export function feedbackDisclosure(input: { messageId: string; reason?: string; consentToShare: boolean }) {
  return input.consentToShare
    ? { reason: input.reason, redactedSnapshot: { messageId: input.messageId } }
    : { reason: null, redactedSnapshot: null };
}
