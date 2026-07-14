import { expect, test, type Page } from "@playwright/test";

// ─── Credentials ─────────────────────────────────────────────────────────────

const admin = {
  email: "flashcard.admin@example.com",
  password: "adminflashcard123",
};

// ─── Helpers ─────────────────────────────────────────────────────────────────

async function login(page: Page) {
  const csrfRes = await page.request.get("/api/auth/csrf");
  expect(csrfRes.ok()).toBeTruthy();
  const { csrfToken } = await csrfRes.json();

  const signInRes = await page.request.post("/api/auth/callback/credentials", {
    form: {
      csrfToken,
      email: admin.email,
      password: admin.password,
      redirect: "false",
      json: "true",
    },
    maxRedirects: 0,
    failOnStatusCode: false,
  });
  expect([200, 302]).toContain(signInRes.status());
}

async function suppressLoadingOverlay(page: Page) {
  await page.addStyleTag({
    content: '[aria-label="Memuat halaman"] { display: none !important; pointer-events: none !important; }',
  });
}

/** Navigate to admin kaigofukushi, open edit modal for the first listed question, go to Tab 3. */
async function openFirstQuestionPembahasanTab(page: Page) {
  await page.goto("/admin/kaigofukushi");
  await suppressLoadingOverlay(page);

  // Wait for table to load — at least one Edit button
  const firstEditBtn = page.getByRole("button", { name: "Edit" }).first();
  await expect(firstEditBtn).toBeVisible({ timeout: 15_000 });

  const firstRow = page.locator("tbody tr").first();
  const questionLabel = await firstRow.locator("input[type='checkbox']").first().getAttribute("aria-label");
  const questionId = questionLabel?.replace(/^Pilih soal\s+/i, "").trim() ?? "";

  await firstRow.getByRole("button", { name: "Edit" }).click();

  // Wait for the modal/form to open
  await expect(page.getByRole("button", { name: /Simpan Perubahan/i })).toBeVisible({ timeout: 10_000 });

  // Click Tab 3: Pembahasan Soal
  const pembahasanTab = page.getByRole("button", { name: /Pembahasan Soal/i });
  await pembahasanTab.click();

  return questionId;
}

// ─── Tests ───────────────────────────────────────────────────────────────────

test.describe("PembahasanEditor — admin kaigofukushi (Tab 3)", () => {
  test.beforeEach(async ({ page }) => {
    await login(page);
  });

  test("Tab 3 menampilkan editor terstruktur, bukan Tiptap biasa", async ({ page }) => {
    await openFirstQuestionPembahasanTab(page);

    // Structured mode: should have the Inti Pembahasan label
    await expect(page.getByText("Inti Pembahasan")).toBeVisible();
    // And Kesimpulan label — use label role to avoid matching textarea content
    await expect(page.locator("label").filter({ hasText: /Kesimpulan/ })).toBeVisible();
    // HTML mode toggle button should be present
    await expect(page.getByRole("button", { name: /Mode HTML Lanjutan/i })).toBeVisible();
  });

  test("menampilkan kotak per pilihan dengan badge BENAR dan SALAH", async ({ page }) => {
    await openFirstQuestionPembahasanTab(page);

    // At least one BENAR badge (the correct answer)
    await expect(page.getByText("BENAR").first()).toBeVisible();
    // At least one SALAH badge (the wrong answers)
    await expect(page.getByText("SALAH").first()).toBeVisible();
  });

  test("field Inti Pembahasan dapat diisi teks", async ({ page }) => {
    await openFirstQuestionPembahasanTab(page);

    // Get the Inti Pembahasan textarea (first textarea under that section)
    const intiLabel = page.getByText("Inti Pembahasan");
    await expect(intiLabel).toBeVisible();

    const intiTextarea = page.locator("textarea").first();
    await intiTextarea.fill("Ini adalah inti pembahasan test.");
    await expect(intiTextarea).toHaveValue("Ini adalah inti pembahasan test.");
  });

  test("field penjelasan per pilihan dapat diisi teks", async ({ page }) => {
    await openFirstQuestionPembahasanTab(page);

    // The correct choice textarea has placeholder "Mengapa pilihan X benar..."
    const benarTextarea = page.getByPlaceholder(/Mengapa pilihan .+ benar/);
    await expect(benarTextarea).toBeVisible();
    await benarTextarea.fill("Pilihan ini benar karena ini alasannya.");
    await expect(benarTextarea).toHaveValue("Pilihan ini benar karena ini alasannya.");
  });

  test("toggle ke Mode HTML Lanjutan menampilkan Tiptap editor", async ({ page }) => {
    await openFirstQuestionPembahasanTab(page);

    await page.getByRole("button", { name: /Mode HTML Lanjutan/i }).click();

    // Warning message should appear
    await expect(page.getByText(/Mode HTML Lanjutan/i)).toBeVisible();
    // "Kembali ke Editor Terstruktur" button should appear
    await expect(page.getByRole("button", { name: /Kembali ke Editor Terstruktur/i })).toBeVisible();
    // Tiptap UI elements: VISUAL / CODE HTML tabs appear
    await expect(page.getByText("VISUAL")).toBeVisible();
    await expect(page.getByText("CODE HTML")).toBeVisible();
  });

  test("dari Mode HTML bisa kembali ke Editor Terstruktur", async ({ page }) => {
    await openFirstQuestionPembahasanTab(page);

    // Switch to HTML mode
    await page.getByRole("button", { name: /Mode HTML Lanjutan/i }).click();
    await expect(page.getByRole("button", { name: /Kembali ke Editor Terstruktur/i })).toBeVisible();

    // Switch back
    await page.getByRole("button", { name: /Kembali ke Editor Terstruktur/i }).click();
    await expect(page.getByText("Inti Pembahasan")).toBeVisible();
    await expect(page.getByRole("button", { name: /Mode HTML Lanjutan/i })).toBeVisible();
  });

  test("menyimpan pembahasan terstruktur: re-load menampilkan data terisi (bukti kaigo-id-manual tersimpan)", async ({ page }) => {
    await openFirstQuestionPembahasanTab(page);

    // Fill Inti Pembahasan
    const intiTextarea = page.locator("textarea").first();
    await intiTextarea.fill("Tes inti pembahasan dari e2e save.");

    // Fill the BENAR choice textarea using its placeholder
    const benarTextarea = page.getByPlaceholder(/Mengapa pilihan .+ benar/);
    await benarTextarea.fill("Alasan pilihan benar dari e2e.");

    // Fill Kesimpulan (last textarea in the form)
    const allTextareas = page.locator("textarea");
    const count = await allTextareas.count();
    const kesimpulanTextarea = allTextareas.nth(count - 1);
    await kesimpulanTextarea.fill("Kesimpulan e2e.");

    // Save
    await page.getByRole("button", { name: /Simpan Perubahan Soal/i }).click();
    // Modal should close after successful save
    await expect(page.getByRole("button", { name: /Simpan Perubahan Soal/i })).not.toBeVisible({ timeout: 10_000 });

    // Re-open the same question and verify structured form pre-populates.
    // Successful pre-population proves the HTML was saved with kaigo-id-manual
    // because parsePembahasanHtml only populates in structured mode when it detects kaigo-id-manual.
    await page.getByRole("button", { name: "Edit" }).first().click();
    await expect(page.getByRole("button", { name: /Simpan Perubahan Soal/i })).toBeVisible();
    await page.getByRole("button", { name: /Pembahasan Soal/i }).click();

    await expect(page.getByText("Inti Pembahasan")).toBeVisible();
    await expect(page.locator("textarea").first()).toHaveValue("Tes inti pembahasan dari e2e save.");
    await expect(page.getByPlaceholder(/Mengapa pilihan .+ benar/)).toHaveValue("Alasan pilihan benar dari e2e.");
  });

  test("pertanyaan dengan HTML kaigo-id-manual: field terisi saat dibuka kembali", async ({ page }) => {
    await openFirstQuestionPembahasanTab(page);

    // First write structured content and save
    const intiTextarea = page.locator("textarea").first();
    await intiTextarea.fill("Inti dari HTML test.");
    await page.getByRole("button", { name: /Simpan Perubahan Soal/i }).click();
    await expect(page.getByRole("button", { name: /Simpan Perubahan Soal/i })).not.toBeVisible({ timeout: 10_000 });

    // Re-open and check the structured mode pre-populates
    await page.getByRole("button", { name: "Edit" }).first().click();
    await expect(page.getByRole("button", { name: /Simpan Perubahan Soal/i })).toBeVisible();
    await page.getByRole("button", { name: /Pembahasan Soal/i }).click();

    // Should be in structured mode with the saved inti pembahasan
    await expect(page.getByText("Inti Pembahasan")).toBeVisible();
    const reloadedIntiTextarea = page.locator("textarea").first();
    await expect(reloadedIntiTextarea).toHaveValue("Inti dari HTML test.");
  });
});

// ─── API verification: stored explanationHtml has kaigo-id-* structure ───────
//
// Note: Tiptap normalizes HTML when loading (strips unknown classes), so we
// cannot inspect the stored value via the Tiptap CODE HTML tab. Instead we
// read it from the tRPC questions.byId endpoint directly.

test.describe("PembahasanEditor — verifikasi DB via tRPC setelah simpan", () => {
  test("explanationHtml yang tersimpan mengandung struktur kaigo-id-* yang benar", async ({ page }) => {
    await login(page);
    await page.goto("/admin/kaigofukushi");
    await suppressLoadingOverlay(page);
    await expect(page.getByRole("button", { name: "Edit" }).first()).toBeVisible({ timeout: 15_000 });

    const firstRow = page.locator("tbody tr").first();
    const questionLabel = await firstRow.locator("input[type='checkbox']").first().getAttribute("aria-label");
    const questionId = questionLabel?.replace(/^Pilih soal\s+/i, "").trim();
    expect(questionId).toBeTruthy();

    // Edit via structured form
    await firstRow.getByRole("button", { name: "Edit" }).click();
    await expect(page.getByRole("button", { name: /Simpan Perubahan/i })).toBeVisible();
    await page.getByRole("button", { name: /Pembahasan Soal/i }).click();

    const uniqueMarker = `api-verify-e2e-${Date.now()}`;
    await page.locator("textarea").first().fill(uniqueMarker);

    // Observe tRPC responses (non-intercepting) to capture the listQuestions refetch
    // that React Query fires after the save mutation.
    const capturedBodies: string[] = [];
    const responseHandler = async (res: import("@playwright/test").Response) => {
      if (!res.url().includes("/api/trpc/")) return;
      try {
        capturedBodies.push(await res.text());
      } catch {
        // ignore
      }
    };
    page.on("response", responseHandler);

    await page.getByRole("button", { name: /Simpan Perubahan Soal/i }).click();
    await expect(page.getByRole("button", { name: /Simpan Perubahan Soal/i })).not.toBeVisible({ timeout: 10_000 });
    // Allow time for the post-save refetch to complete
    await page.waitForTimeout(2_000);
    page.off("response", responseHandler);

    // Search all captured tRPC responses for our question's explanationHtml
    let explanationHtml = "";
    for (const body of capturedBodies) {
      try {
        const parsed = JSON.parse(body) as unknown;
        const flatItems: unknown[] = Array.isArray(parsed)
          ? (parsed as unknown[]).flatMap((x) => (Array.isArray(x) ? x : [x]))
          : [parsed];
        for (const item of flatItems) {
          // listQuestions returns { items: Question[] } — tRPC v11 has no json wrapper
          const qs = (item as { result?: { data?: { items?: unknown[] } } })
            ?.result?.data?.items;
          if (Array.isArray(qs)) {
            const found = qs.find(
              (q) => (q as { id?: string })?.id === questionId,
            ) as { explanationHtml?: string } | undefined;
            if (found?.explanationHtml) {
              explanationHtml = found.explanationHtml;
              break;
            }
          }
        }
        if (explanationHtml) break;
      } catch {
        // skip non-JSON responses
      }
    }

    if (!explanationHtml) {
      console.log("No match found. Bodies count:", capturedBodies.length);
      capturedBodies.forEach((b, i) => console.log(`Body[${i}]:`, b.slice(0, 500)));
    }

    expect(explanationHtml).toContain("kaigo-id-manual");
    expect(explanationHtml).toContain("kaigo-id-card");
    expect(explanationHtml).toContain("kaigo-id-choice is-correct");
    expect(explanationHtml).toContain("kaigo-id-choice is-wrong");
    expect(explanationHtml).toContain(uniqueMarker);
  });
});
