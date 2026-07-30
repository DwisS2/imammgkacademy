import fs from "node:fs";
import postgres from "postgres";

function loadEnvFiles() {
  for (const f of [".env.local", ".env"]) {
    try {
      const c = fs.readFileSync(f, "utf8");
      for (const l of c.split("\n")) {
        const t = l.trim();
        if (!t || t.startsWith("#")) continue;
        const i = t.indexOf("=");
        if (i === -1) continue;
        const k = t.slice(0, i).trim();
        let v = t.slice(i + 1).trim();
        if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'")))
          v = v.slice(1, -1);
        if (!process.env[k]) process.env[k] = v;
      }
    } catch {}
  }
}

const APPLY = process.argv.includes("--apply");

async function main() {
  loadEnvFiles();
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required");
  const sql = postgres(process.env.DATABASE_URL, { max: 1, prepare: false });

  // WB 2012 Q1-Q8 (order 307-314) are identical to Jul 2017 Q1-Q8 (order 737-744)
  const mapping = [
    { wbOrder: 307, julOrder: 737 },
    { wbOrder: 308, julOrder: 738 },
    { wbOrder: 309, julOrder: 739 },
    { wbOrder: 310, julOrder: 740 },
    { wbOrder: 311, julOrder: 741 },
    { wbOrder: 312, julOrder: 742 },
    { wbOrder: 313, julOrder: 743 },
    { wbOrder: 314, julOrder: 744 },
  ];

  const wbUrl = "https://nihonez.com/jlpt-test/jlpt-official-practice-workbook-published-2012-n4/";
  const julUrl = "https://nihonez.com/jlpt-test/jlpt-n4-mock-test-july-2017/";

  console.log("=== Copying Jul 2017 structured transcripts to WB 2012 (Q1-Q8) ===\n");

  for (const m of mapping) {
    // Get Jul 2017 explanation_id (structured HTML)
    const julRows = await sql`
      SELECT explanation_id
      FROM nihonez_questions
      WHERE test_url = ${julUrl}
        AND level = 'N4' AND section_name = 'Listening'
        AND order_index = ${m.julOrder}
    `;

    if (julRows.length === 0 || !julRows[0].explanation_id) {
      console.log(`  ❌ Jul 2017 order ${m.julOrder}: No structured transcript found`);
      continue;
    }

    const structuredHtml = julRows[0].explanation_id;
    console.log(`  ✅ Jul 2017 order ${m.julOrder}: Got ${structuredHtml.length} chars`);

    if (APPLY) {
      await sql`
        UPDATE nihonez_questions
        SET explanation_id = ${structuredHtml},
            explanation_status = 'manual_transcript',
            explanation_translated_at = NOW(),
            explanation_translation_version = 'listening-structured-v1',
            explanation_translation_provider = 'manual-reviewed'
        WHERE test_url = ${wbUrl}
          AND level = 'N4' AND section_name = 'Listening'
          AND order_index = ${m.wbOrder}
      `;
      console.log(`    → Updated WB 2012 order ${m.wbOrder}`);
    } else {
      console.log(`    → [DRY] Would update WB 2012 order ${m.wbOrder}`);
    }
  }

  if (!APPLY) {
    console.log("\n[DRY RUN] Use --apply to actually update the database");
  } else {
    console.log("\n✅ Done! Copied 8 structured transcripts from Jul 2017 to WB 2012");
  }

  await sql.end();
}

main().catch(console.error);
