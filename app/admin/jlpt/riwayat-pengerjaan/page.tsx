import { Suspense } from "react";
import { JlptTableSkeleton } from "@/components/admin/JlptMonitoringShared";
import AttemptHistoryClient from "./AttemptHistoryClient";

export default function JlptAttemptHistoryPage() {
  return (
    <Suspense fallback={<JlptTableSkeleton rows={8} />}>
      <AttemptHistoryClient />
    </Suspense>
  );
}

