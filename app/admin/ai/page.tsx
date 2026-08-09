"use client";

import { trpc } from "@/lib/trpc/client";

export default function AdminAiPage() {
  const utils = trpc.useUtils();
  const dashboard = trpc.adminAi.getDashboard.useQuery();
  const config = trpc.adminAi.getConfig.useQuery();
  const sources = trpc.adminAi.listSources.useQuery();
  const feedback = trpc.adminAi.getFeedbackQueue.useQuery();
  const usage = trpc.adminAi.getUsage.useQuery({ limit: 20 });
  const retrieval = trpc.adminAi.getRetrievalMetrics.useQuery();
  const evalRuns = trpc.adminAi.getEvalRuns.useQuery();
  const refresh = () => {
    utils.adminAi.getDashboard.invalidate();
    utils.adminAi.getConfig.invalidate();
    utils.adminAi.listSources.invalidate();
  };
  const killSwitch = trpc.adminAi.updateGlobalKillSwitch.useMutation({ onSuccess: refresh });
  const updateFeature = trpc.adminAi.updateFeature.useMutation({ onSuccess: refresh });
  const updateProvider = trpc.adminAi.updateProvider.useMutation({ onSuccess: refresh });
  const updateSource = trpc.adminAi.updateSourceEligibility.useMutation({ onSuccess: refresh });
  const startIndex = trpc.adminAi.startIndexJob.useMutation({ onSuccess: refresh });

  if (dashboard.isLoading) return <main className="p-8 text-sm text-slate-500">Memuat operasi AI…</main>;
  if (dashboard.error) return <main className="p-8 text-rose-700">Dashboard AI gagal dimuat. <button onClick={() => dashboard.refetch()} className="underline">Coba lagi</button></main>;
  const data = dashboard.data!;
  const operationError = killSwitch.error ?? updateFeature.error ?? updateProvider.error ?? updateSource.error ?? startIndex.error;

  return <main className="space-y-8 p-5 sm:p-8">
    <header>
      <p className="text-xs font-black uppercase tracking-[0.18em] text-orange-600">Governance & observability</p>
      <h1 className="mt-1 text-3xl font-black text-slate-950">AI Operations</h1>
      <p className="mt-2 text-sm text-slate-500">Prompt dan respons mentah tidak ditampilkan. Aktivasi melewati rights, eval, entitlement, dan quota gate.</p>
    </header>

    <div className={`rounded-2xl border p-4 ${data.globalEnabled ? "border-emerald-200 bg-emerald-50" : "border-amber-200 bg-amber-50"}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><p className="font-black">Global AI: {data.globalEnabled ? "AKTIF" : "NONAKTIF"}</p><p className="mt-1 text-sm">Environment gate: {data.environmentEnabled ? "ready" : "off"}. Database kill switch tercatat di audit log.</p></div>
        <button type="button" disabled={killSwitch.isPending || (!data.environmentEnabled && !data.globalEnabled)} onClick={() => killSwitch.mutate({ enabled: !data.globalEnabled })} className="rounded-xl bg-slate-950 px-4 py-2 text-sm font-black text-white disabled:opacity-40">{data.globalEnabled ? "Matikan AI" : "Aktifkan AI"}</button>
      </div>
      {operationError ? <p className="mt-2 text-sm font-semibold text-rose-700">{operationError.message}</p> : null}
    </div>

    <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {[{ label: "Knowledge sources", value: data.sources }, { label: "Indexed chunks", value: data.chunks }, { label: "AI requests", value: data.requests }, { label: "Feedback terbuka", value: data.openFeedback }, { label: "Input tokens", value: data.inputTokens }, { label: "Output tokens", value: data.outputTokens }, { label: "Index jobs gagal", value: data.failedJobs }, { label: "Biaya", value: data.costAvailable ? "Tersedia" : "Price card belum ada" }].map((item) => <article key={item.label} className="rounded-2xl border border-slate-200 bg-white p-5"><p className="text-xs font-bold uppercase tracking-wide text-slate-400">{item.label}</p><p className="mt-2 text-2xl font-black text-slate-950">{item.value}</p></article>)}
    </section>

    <section className="rounded-2xl border border-slate-200 bg-white p-5">
      <h2 className="text-lg font-black">Provider & feature config</h2>
      {config.isLoading ? <p className="mt-3 text-sm text-slate-500">Memuat konfigurasi…</p> : <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div><p className="text-sm font-bold">Provider ({config.data?.providers.length ?? 0})</p>{config.data?.providers.map((provider) => <div key={provider.id} className="mt-2 flex items-center justify-between gap-3 rounded-xl bg-slate-50 p-3 text-sm"><span>{provider.name} / {provider.model} · {provider.enabled ? "enabled" : "disabled"}</span><button type="button" onClick={() => updateProvider.mutate({ id: provider.id, name: provider.name, baseUrl: provider.baseUrl, model: provider.model, secretEnvKey: provider.secretEnvKey, enabled: !provider.enabled, isDefault: provider.isDefault, capabilities: provider.capabilities })} className="font-black text-orange-700">{provider.enabled ? "Disable" : "Enable"}</button></div>)}</div>
        <div><p className="text-sm font-bold">Feature flags ({config.data?.features.filter((item) => item.feature !== "__global__").length ?? 0})</p>{config.data?.features.filter((item) => item.feature !== "__global__").map((feature) => <div key={feature.id} className="mt-2 flex items-center justify-between gap-3 rounded-xl bg-slate-50 p-3 text-sm"><span>{feature.feature} · {feature.enabled ? "enabled" : "disabled"} · {feature.dailyLimit}/hari</span><button type="button" onClick={() => updateFeature.mutate({ feature: feature.feature, packageId: feature.packageId, enabled: !feature.enabled, dailyLimit: feature.dailyLimit, inputTokenLimit: feature.inputTokenLimit, outputTokenLimit: feature.outputTokenLimit, providerConfigId: feature.providerConfigId, promptVersionId: feature.promptVersionId, modelOverride: feature.modelOverride })} className="font-black text-orange-700">{feature.enabled ? "Disable" : "Enable"}</button></div>)}</div>
      </div>}
    </section>

    <section className="rounded-2xl border border-slate-200 bg-white p-5">
      <h2 className="text-lg font-black">Source eligibility</h2>
      <p className="mt-1 text-sm text-slate-500">Rights approval membuka staging index. Publication baru diizinkan setelah eval attestation lulus.</p>
      <div className="mt-4 overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="border-b text-slate-500"><th className="py-2">Sumber</th><th>Module</th><th>Rights</th><th>Stage</th><th>Publish</th><th>Aksi</th></tr></thead><tbody>
        {sources.data?.map((source) => <tr key={source.id} className="border-b border-slate-100"><td className="py-3 font-semibold">{source.title}</td><td>{source.module}</td><td>{source.rightsStatus}</td><td>{source.indexEligible ? "eligible" : "blocked"}</td><td>{source.published ? "live" : "off"}</td><td><div className="flex flex-wrap gap-3">
          {!source.indexEligible ? <button type="button" className="font-black text-orange-700" onClick={() => {
            const evidence = window.prompt("Referensi bukti hak inference dan indexing");
            const territoryAudience = window.prompt("Cakupan wilayah dan audiens", "Indonesia / enrolled learners");
            const effectiveDate = window.prompt("Tanggal efektif (YYYY-MM-DD)");
            const reviewDate = window.prompt("Tanggal review/expiry (YYYY-MM-DD)");
            const approver = window.prompt("Nama/identitas approver");
            const deletionDuties = window.prompt("Kewajiban penghapusan saat izin berakhir");
            const derivative = window.confirm("Apakah izin juga mencakup pembuatan latihan turunan?");
            if (evidence && territoryAudience && effectiveDate && reviewDate && approver && deletionDuties) updateSource.mutate({ id: source.id, rightsStatus: "verified", rightsEvidence: evidence, rightsAttestation: { permittedOperations: derivative ? ["inference", "indexing", "derivative"] : ["inference", "indexing"], territoryAudience, effectiveDate, reviewDate, approver, deletionDuties }, indexEligible: true, published: false });
          }}>Verify rights</button> : <button type="button" className="font-black text-rose-700" onClick={() => updateSource.mutate({ id: source.id, rightsStatus: source.rightsStatus as "unverified" | "verified" | "denied" | "expired", rightsEvidence: source.rightsEvidence, indexEligible: false, published: false })}>Block</button>}
          {source.indexEligible ? <button type="button" className="font-black text-violet-700" onClick={() => startIndex.mutate({ sourceId: source.id })}>Reindex</button> : null}
          {source.indexEligible && !source.published ? <button type="button" className="font-black text-emerald-700" onClick={() => updateSource.mutate({ id: source.id, rightsStatus: "verified", rightsEvidence: source.rightsEvidence, indexEligible: true, published: true })}>Publish after eval</button> : null}
        </div></td></tr>)}
      </tbody></table>{sources.data?.length === 0 ? <p className="py-8 text-center text-slate-500">Belum ada source registry. Jalankan ai:register-sources setelah migration.</p> : null}</div>
    </section>

    <section className="grid gap-5 lg:grid-cols-2">
      <div className="rounded-2xl border border-slate-200 bg-white p-5"><h2 className="text-lg font-black">Retrieval</h2><p className="mt-3 text-sm text-slate-600">{retrieval.data ? `${retrieval.data.chunks} chunks · ${retrieval.data.indexedSources} sources · ${retrieval.data.protectedChunks} protected` : "Memuat metric…"}</p><p className="mt-2 text-xs text-slate-500">{retrieval.data?.note}</p></div>
      <div className="rounded-2xl border border-slate-200 bg-white p-5"><h2 className="text-lg font-black">Usage terbaru</h2>{usage.data?.slice(0, 8).map((item) => <p key={item.id} className="mt-2 text-xs text-slate-600">{item.feature} · {item.model} · {item.inputTokens}/{item.outputTokens} token · {item.status}</p>)}{usage.data?.length === 0 ? <p className="mt-3 text-sm text-slate-500">Belum ada usage.</p> : null}</div>
    </section>

    <section className="rounded-2xl border border-slate-200 bg-white p-5"><h2 className="text-lg font-black">Feedback dengan consent</h2>{feedback.data?.length ? feedback.data.map((item) => <p key={item.id} className="mt-3 rounded-xl bg-slate-50 p-3 text-sm">Rating {item.rating}/5 · {item.reason ?? "Tanpa alasan"} · {item.status}</p>) : <p className="mt-3 text-sm text-slate-500">Tidak ada feedback yang diizinkan untuk ditinjau admin.</p>}</section>
    <section className="rounded-2xl border border-slate-200 bg-white p-5"><h2 className="text-lg font-black">Release eval evidence</h2><p className="mt-1 text-sm text-slate-500">Bangun submission dari minimal 200 observation-level cases dengan <code>npm run ai:eval:build</code>, lalu kirim payload melalui <code>adminAi.runEval</code>. Angka agregat manual tidak diterima tanpa HMAC artifact.</p>{evalRuns.isLoading ? <p className="mt-4 text-sm text-slate-500">Memuat riwayat eval…</p> : evalRuns.error ? <p className="mt-4 text-sm text-rose-700">Riwayat eval gagal dimuat.</p> : evalRuns.data?.length ? <div className="mt-4 space-y-2">{evalRuns.data.map((run) => <div key={run.id} className={`rounded-xl p-3 text-sm ${run.action === "eval.pass" ? "bg-emerald-50 text-emerald-900" : "bg-rose-50 text-rose-900"}`}><strong>{run.action === "eval.pass" ? "PASS" : "FAIL"}</strong> · source {run.sourceId} · {new Date(run.createdAt).toLocaleString("id-ID")}</div>)}</div> : <p className="mt-4 text-sm text-slate-500">Belum ada eval terattestasi. Source tidak dapat dipublikasikan.</p>}</section>
  </main>;
}
