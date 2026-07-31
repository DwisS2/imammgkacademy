import { Suspense } from "react";
import { ExamPackageList } from "./ExamPackageList";

export default function AdminJlptExamsPage() {
  return (
    <Suspense fallback={<PackageListSkeleton />}>
      <ExamPackageList />
    </Suspense>
  );
}

function PackageListSkeleton() {
  return (
    <div className="mx-auto max-w-[1500px] animate-pulse space-y-6" aria-label="Memuat daftar paket">
      <div className="h-20 rounded-2xl bg-slate-200/70" />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[0, 1, 2, 3].map((item) => <div key={item} className="h-28 rounded-2xl bg-white" />)}
      </div>
      <div className="h-[420px] rounded-2xl bg-white" />
    </div>
  );
}
