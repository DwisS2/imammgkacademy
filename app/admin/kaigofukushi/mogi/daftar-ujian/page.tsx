import { Suspense } from "react";
import { MogiExamListPage } from "@/components/admin/mogi/MogiExamListPage";

export default function Page() {
  return (
    <Suspense fallback={<div className="h-80 animate-pulse rounded-2xl bg-white" />}>
      <MogiExamListPage />
    </Suspense>
  );
}
