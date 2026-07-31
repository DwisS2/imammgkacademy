import { Suspense } from "react";
import { JlptTableSkeleton } from "@/components/admin/JlptMonitoringShared";
import MonitoringStudentsClient from "./MonitoringStudentsClient";

export default function JlptMonitoringStudentsPage() {
  return (
    <Suspense fallback={<JlptTableSkeleton rows={8} />}>
      <MonitoringStudentsClient />
    </Suspense>
  );
}

