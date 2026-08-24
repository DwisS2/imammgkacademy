/** The MOGI (模擬試験) surface is the only surface where Tutor AI is disabled. */
export function isMogiExamSurface(input: {
  route?: string | null;
  module?: string | null;
}) {
  const route = input.route ?? "";
  return (
    input.module === "mogi" ||
    /^\/kaigofukushi-tryout\/mogi(?:\/|$)/i.test(route)
  );
}
