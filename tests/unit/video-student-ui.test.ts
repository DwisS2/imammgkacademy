import assert from "node:assert/strict";
import test from "node:test";
import { formatContinuePosition, hasUnreadStudentReply, resolveStudentVideoCtaState } from "@/lib/video/student-ui";

test("student video CTA state follows backend progress", () => {
  assert.deepEqual(resolveStudentVideoCtaState(null), {
    label: "Mulai Belajar",
    status: "Belum Dimulai",
    progressPercent: 0,
  });

  assert.deepEqual(resolveStudentVideoCtaState({ lastPositionSeconds: 42, progressPercent: 35 }), {
    label: "Lanjutkan",
    status: "Sedang Dipelajari",
    progressPercent: 35,
  });

  assert.deepEqual(resolveStudentVideoCtaState({ isCompleted: true, progressPercent: 62 }), {
    label: "Tonton Ulang",
    status: "Selesai",
    progressPercent: 100,
  });
});

test("student reply unread rule is separate from admin read state", () => {
  const firstReply = new Date("2026-07-15T08:00:00.000Z");
  const readAt = new Date("2026-07-15T08:05:00.000Z");
  const editedReply = new Date("2026-07-15T08:10:00.000Z");

  assert.equal(hasUnreadStudentReply({ adminRepliedAt: null, studentReplyReadAt: null }), false);
  assert.equal(hasUnreadStudentReply({ adminRepliedAt: firstReply, studentReplyReadAt: null }), true);
  assert.equal(hasUnreadStudentReply({ adminRepliedAt: firstReply, studentReplyReadAt: readAt }), false);
  assert.equal(hasUnreadStudentReply({ adminRepliedAt: firstReply, replyUpdatedAt: editedReply, studentReplyReadAt: readAt }), true);
});

test("continue position uses compact timestamp format", () => {
  assert.equal(formatContinuePosition(25), "0:25");
  assert.equal(formatContinuePosition(754), "12:34");
  assert.equal(formatContinuePosition(3671), "1:01:11");
});
