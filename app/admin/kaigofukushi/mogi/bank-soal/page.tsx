import { Suspense } from "react";
import { MogiQuestionBankPage } from "@/components/admin/mogi/MogiQuestionBankPage";

export default function Page() {
  return (
    <Suspense fallback={<div className="h-80 animate-pulse rounded-2xl bg-white" />}>
      <MogiQuestionBankPage />
    </Suspense>
  );
}
