import { expect, test } from "@playwright/test";
import { execSync } from "node:child_process";

test.describe("migration regression", () => {
  test("drizzle metadata is internally consistent and ledger repair is a no-op on migrated database", async () => {
    const checkOutput = execSync("npx drizzle-kit check", { encoding: "utf8" });
    expect(checkOutput).toContain("Everything's fine");

    const repairOutput = execSync("npm run db:repair-ledger", { encoding: "utf8" });
    expect(repairOutput).toContain('"missingLedgerCount": 0');
    expect(repairOutput).toContain('"missingMarkers": []');
  });
});
