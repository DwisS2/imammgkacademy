import KokushiPdfStudentDetailPage from "@/components/admin/KokushiPdfStudentDetailPage";

export default async function AdminKokushiPdfStudentDetailRoute({
  params,
}: {
  params: Promise<{ userId: string }>;
}) {
  const { userId } = await params;
  return <KokushiPdfStudentDetailPage userId={userId} />;
}
