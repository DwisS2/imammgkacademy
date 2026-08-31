import assert from "node:assert/strict";
import test from "node:test";
import { isSessionStillActive } from "@/lib/auth/session-policy";

test("siswa hanya punya satu sesi perangkat yang aktif", () => {
  assert.equal(
    isSessionStillActive({
      role: "user",
      sessionId: "session-baru",
      activeSessionId: "session-baru",
    }),
    true,
  );

  assert.equal(
    isSessionStillActive({
      role: "user",
      sessionId: "session-lama",
      activeSessionId: "session-baru",
    }),
    false,
  );
});

test("admin tetap valid tanpa batas perangkat", () => {
  assert.equal(
    isSessionStillActive({
      role: "admin",
      sessionId: "admin-session-lama",
      activeSessionId: null,
    }),
    true,
  );
});

test("sesi siswa tanpa penanda aktif tidak dianggap valid", () => {
  assert.equal(
    isSessionStillActive({
      role: "user",
      sessionId: null,
      activeSessionId: "session-aktif",
    }),
    false,
  );
});
