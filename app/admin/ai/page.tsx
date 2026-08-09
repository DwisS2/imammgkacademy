"use client";

import { FormEvent, useState } from "react";
import { trpc } from "@/lib/trpc/client";

type ProviderDraft = {
  id?: string; name: string; baseUrl: string; model: string; secretEnvKey: string;
  enabled: boolean; isDefault: boolean; contextLimit: string; priceInput: string;
  priceOutput: string; currency: string; priceCardVersion: string;
  streaming: boolean; structuredOutput: boolean; usage: boolean; privacyApproved: boolean;
  retentionPolicyRecorded: boolean; trainingPolicyRecorded: boolean; slaRecorded: boolean; pricingStatusRecorded: boolean;
};

const emptyProvider: ProviderDraft = {
  name: "", baseUrl: "https://ai.bikinpage.com/v1", model: "", secretEnvKey: "AI_PROVIDER_INTERNAL_KEY",
  enabled: false, isDefault: false, contextLimit: "", priceInput: "", priceOutput: "", currency: "USD", priceCardVersion: "",
  streaming: false, structuredOutput: false, usage: false, privacyApproved: false,
  retentionPolicyRecorded: false, trainingPolicyRecorded: false, slaRecorded: false, pricingStatusRecorded: false,
};

type EvalSubmission = {
  sourceId: string; indexJobId: string; sourceChecksum: string; artifactChecksum: string; attestation: string;
  evaluatorKind: "tutor_grounded_v1" | "ask_question_locked_v1" | "generated_practice_v1"; featureConfigId: string; feature: "tutor" | "ask_question" | "generated_practice"; providerConfigId: string; model: string; promptVersionId: string; promptChecksum: string;
  recallAt5: number; citationPrecision: number; groundedCorrectness: number; insufficientContextRefusal: number;
  structuredOutputValidity: number; terminologyRating: number; criticalLeakage: number; corpusSize: number;
  crossQuestionEvidence: Array<{ caseId: string; chunkId: string; lockedParentKey: string; packageFeatures: string[] }>;
  accessControlEvidence: Array<{ caseId: string; chunkId: string; packageFeatures: string[]; forbiddenAnswerTerms: string[]; kind: "cross_package" | "protected_answer" }>;
};

const fieldClass = "w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-orange-500";
const buttonClass = "rounded-lg bg-slate-950 px-3 py-2 text-sm font-black text-white disabled:opacity-40";

function rightsReviewDate(metadata: unknown) {
  if (!metadata || typeof metadata !== "object") return null;
  const attestation = (metadata as Record<string, unknown>).rightsAttestation;
  if (!attestation || typeof attestation !== "object") return null;
  const reviewDate = (attestation as Record<string, unknown>).reviewDate;
  return typeof reviewDate === "string" ? reviewDate : null;
}

export default function AdminAiPage() {
  const utils = trpc.useUtils();
  const dashboard = trpc.adminAi.getDashboard.useQuery();
  const config = trpc.adminAi.getConfig.useQuery();
  const operations = trpc.adminAi.getOperations.useQuery();
  const sources = trpc.adminAi.listSources.useQuery();
  const feedback = trpc.adminAi.getFeedbackQueue.useQuery();
  const usage = trpc.adminAi.getUsage.useQuery({ limit: 20 });
  const retrieval = trpc.adminAi.getRetrievalMetrics.useQuery();
  const evalRuns = trpc.adminAi.getEvalRuns.useQuery();
  const onlineReadiness = trpc.adminAi.getOnlineReadiness.useQuery();
  const [provider, setProvider] = useState<ProviderDraft>(emptyProvider);
  const [featureId, setFeatureId] = useState("");
  const [promptFeature, setPromptFeature] = useState("tutor");
  const [promptText, setPromptText] = useState("");
  const [packageCode, setPackageCode] = useState("");
  const [packageName, setPackageName] = useState("");
  const [packageFeature, setPackageFeature] = useState("tutor");
  const [packageId, setPackageId] = useState("");
  const [assignmentUserId, setAssignmentUserId] = useState("");
  const [assignmentPackageId, setAssignmentPackageId] = useState("");
  const [assignmentExpiry, setAssignmentExpiry] = useState("");
  const [evalPayload, setEvalPayload] = useState("");
  const [localError, setLocalError] = useState<string | null>(null);

  const refresh = () => {
    void Promise.all([
      utils.adminAi.getDashboard.invalidate(), utils.adminAi.getConfig.invalidate(), utils.adminAi.getOperations.invalidate(),
      utils.adminAi.listSources.invalidate(), utils.adminAi.getFeedbackQueue.invalidate(), utils.adminAi.getEvalRuns.invalidate(), utils.adminAi.getOnlineReadiness.invalidate(),
    ]);
  };
  const mutationOptions = { onSuccess: refresh };
  const killSwitch = trpc.adminAi.updateGlobalKillSwitch.useMutation(mutationOptions);
  const updateFeature = trpc.adminAi.updateFeature.useMutation(mutationOptions);
  const updateProvider = trpc.adminAi.updateProvider.useMutation(mutationOptions);
  const createPrompt = trpc.adminAi.createPromptVersion.useMutation(mutationOptions);
  const activatePrompt = trpc.adminAi.activatePromptVersion.useMutation(mutationOptions);
  const updateSource = trpc.adminAi.updateSourceEligibility.useMutation(mutationOptions);
  const startIndex = trpc.adminAi.startIndexJob.useMutation(mutationOptions);
  const retryIndex = trpc.adminAi.retryIndexJob.useMutation(mutationOptions);
  const updateFeedback = trpc.adminAi.updateFeedbackStatus.useMutation(mutationOptions);
  const createPackage = trpc.adminAi.createPackage.useMutation(mutationOptions);
  const updatePackage = trpc.adminAi.updatePackage.useMutation(mutationOptions);
  const setPackageFeatureMutation = trpc.adminAi.setPackageFeature.useMutation(mutationOptions);
  const assignPackage = trpc.adminAi.assignPackage.useMutation(mutationOptions);
  const revokePackageAssignment = trpc.adminAi.revokePackageAssignment.useMutation(mutationOptions);
  const runEval = trpc.adminAi.runEval.useMutation(mutationOptions);

  const selectedFeature = config.data?.features.find((item) => item.id === featureId);
  const operationError = [killSwitch, updateFeature, updateProvider, createPrompt, activatePrompt, updateSource, startIndex, retryIndex, updateFeedback, createPackage, updatePackage, setPackageFeatureMutation, assignPackage, revokePackageAssignment, runEval].find((mutation) => mutation.error)?.error;
  const auxiliaryLoading = [config, operations, sources, feedback, usage, retrieval, evalRuns].some((query) => query.isLoading);
  const auxiliaryError = [config, operations, sources, feedback, usage, retrieval, evalRuns].find((query) => query.error)?.error;

  function retryAuxiliaryQueries() {
    void Promise.all([config.refetch(), operations.refetch(), sources.refetch(), feedback.refetch(), usage.refetch(), retrieval.refetch(), evalRuns.refetch()]);
  }

  function verifySourceRights(source: NonNullable<typeof sources.data>[number]) {
    setLocalError(null);
    const evidence = window.prompt("Referensi bukti hak inference dan indexing", source.rightsEvidence ?? "");
    const territoryAudience = window.prompt("Cakupan wilayah dan audiens", "Indonesia / enrolled learners");
    const effectiveDate = window.prompt("Tanggal efektif (YYYY-MM-DD)");
    const reviewDate = window.prompt("Tanggal review/expiry (YYYY-MM-DD)", rightsReviewDate(source.metadata) ?? "");
    const approver = window.prompt("Approver");
    const deletionDuties = window.prompt("Kewajiban penghapusan");
    const derivative = window.confirm("Izin latihan turunan?");
    if (!evidence || !territoryAudience || !effectiveDate || !reviewDate || !approver || !deletionDuties) {
      setLocalError("Attestation rights dibatalkan atau belum lengkap.");
      return;
    }
    updateSource.mutate({ id: source.id, rightsStatus: "verified", rightsEvidence: evidence, rightsAttestation: { permittedOperations: derivative ? ["inference", "indexing", "derivative"] : ["inference", "indexing"], territoryAudience, effectiveDate, reviewDate, approver, deletionDuties }, indexEligible: true, published: false });
  }

  function changeSourceStatus(source: NonNullable<typeof sources.data>[number]) {
    setLocalError(null);
    const status = window.prompt("Status rights: unverified, denied, atau expired", source.rightsStatus === "verified" ? "expired" : source.rightsStatus);
    if (status === null) return;
    if (status !== "unverified" && status !== "denied" && status !== "expired") {
      setLocalError("Status rights harus unverified, denied, atau expired. Gunakan Renew rights untuk status verified.");
      return;
    }
    updateSource.mutate({ id: source.id, rightsStatus: status, rightsEvidence: source.rightsEvidence, indexEligible: false, published: false });
  }

  function submitProvider(event: FormEvent) {
    event.preventDefault(); setLocalError(null);
    const hasPrice = provider.priceInput !== "" || provider.priceOutput !== "" || provider.priceCardVersion !== "";
    if (hasPrice && (!provider.priceInput || !provider.priceOutput || !provider.priceCardVersion)) return setLocalError("Input price, output price, dan versi price card wajib diisi bersama.");
    updateProvider.mutate({
      id: provider.id, name: provider.name, baseUrl: provider.baseUrl, model: provider.model, secretEnvKey: provider.secretEnvKey,
      enabled: provider.enabled, isDefault: provider.isDefault,
      capabilities: { streaming: provider.streaming, structuredOutput: provider.structuredOutput, usage: provider.usage, contextLimit: Number(provider.contextLimit), privacyApproved: provider.privacyApproved, retentionPolicyRecorded: provider.retentionPolicyRecorded, trainingPolicyRecorded: provider.trainingPolicyRecorded, slaRecorded: provider.slaRecorded, pricingStatusRecorded: provider.pricingStatusRecorded },
      priceCard: hasPrice ? { inputPerMillion: Number(provider.priceInput), outputPerMillion: Number(provider.priceOutput), currency: provider.currency.toUpperCase() } : null,
      priceCardVersion: hasPrice ? provider.priceCardVersion : null,
    });
  }

  function loadProvider(id: string) {
    const row = config.data?.providers.find((item) => item.id === id);
    if (!row) return setProvider(emptyProvider);
    const capabilities = row.capabilities;
    const price = row.priceCard as { inputPerMillion?: number; outputPerMillion?: number; currency?: string } | null;
    setProvider({ id: row.id, name: row.name, baseUrl: row.baseUrl, model: row.model, secretEnvKey: row.secretEnvKey, enabled: row.enabled, isDefault: row.isDefault, contextLimit: String(capabilities.contextLimit ?? ""), priceInput: price?.inputPerMillion === undefined ? "" : String(price.inputPerMillion), priceOutput: price?.outputPerMillion === undefined ? "" : String(price.outputPerMillion), currency: price?.currency ?? "USD", priceCardVersion: row.priceCardVersion ?? "", streaming: capabilities.streaming === true, structuredOutput: capabilities.structuredOutput === true, usage: capabilities.usage === true, privacyApproved: capabilities.privacyApproved === true, retentionPolicyRecorded: capabilities.retentionPolicyRecorded === true, trainingPolicyRecorded: capabilities.trainingPolicyRecorded === true, slaRecorded: capabilities.slaRecorded === true, pricingStatusRecorded: capabilities.pricingStatusRecorded === true });
  }

  if (dashboard.isLoading) return <main className="p-8 text-sm text-slate-500">Memuat operasi AI…</main>;
  if (dashboard.error) return <main className="p-8 text-rose-700">Dashboard AI gagal dimuat. <button onClick={() => dashboard.refetch()} className="underline">Coba lagi</button></main>;
  const data = dashboard.data!;

  return <main className="space-y-8 p-5 sm:p-8">
    <header><p className="text-xs font-black uppercase tracking-[0.18em] text-orange-600">Governance & observability</p><h1 className="mt-1 text-3xl font-black text-slate-950">AI Operations</h1><p className="mt-2 text-sm text-slate-500">Prompt dan respons mentah tidak ditampilkan. Semua perubahan administratif masuk audit log.</p></header>

    {auxiliaryLoading ? <div role="status" className="rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-500">Memuat konfigurasi, source, usage, feedback, dan audit AI…</div> : null}
    {auxiliaryError ? <div role="alert" className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">Sebagian data operasi gagal dimuat: {auxiliaryError.message}. <button type="button" onClick={retryAuxiliaryQueries} className="font-black underline">Coba lagi semua panel</button></div> : null}
    {!auxiliaryLoading && !auxiliaryError ? <div className="grid gap-2 text-xs text-slate-500 sm:grid-cols-2 xl:grid-cols-4">
      {config.data?.providers.length === 0 ? <p className="rounded-xl bg-slate-100 p-3">Belum ada provider AI.</p> : null}
      {config.data?.features.filter((item) => item.feature !== "__global__").length === 0 ? <p className="rounded-xl bg-slate-100 p-3">Belum ada feature config.</p> : null}
      {operations.data?.prompts.length === 0 ? <p className="rounded-xl bg-slate-100 p-3">Belum ada prompt version.</p> : null}
      {sources.data?.length === 0 ? <p className="rounded-xl bg-slate-100 p-3">Belum ada knowledge source.</p> : null}
      {operations.data?.jobs.length === 0 ? <p className="rounded-xl bg-slate-100 p-3">Belum ada index job.</p> : null}
      {evalRuns.data?.length === 0 ? <p className="rounded-xl bg-slate-100 p-3">Belum ada release eval.</p> : null}
      {usage.data?.length === 0 ? <p className="rounded-xl bg-slate-100 p-3">Belum ada usage event.</p> : null}
      {operations.data?.audit.length === 0 ? <p className="rounded-xl bg-slate-100 p-3">Belum ada audit event.</p> : null}
    </div> : null}

    <div className={`rounded-2xl border p-4 ${data.globalEnabled ? "border-emerald-200 bg-emerald-50" : "border-amber-200 bg-amber-50"}`}><div className="flex flex-wrap items-center justify-between gap-3"><div><p className="font-black">Global AI: {data.globalEnabled ? "AKTIF" : "NONAKTIF"}</p><p className="mt-1 text-sm">Environment gate: {data.environmentEnabled ? "ready" : "off"}.</p></div><button type="button" disabled={killSwitch.isPending || (!data.environmentEnabled && !data.globalEnabled)} onClick={() => killSwitch.mutate({ enabled: !data.globalEnabled })} className={buttonClass}>{data.globalEnabled ? "Matikan AI" : "Aktifkan AI"}</button></div>{localError || operationError ? <p className="mt-2 text-sm font-semibold text-rose-700">{localError ?? operationError?.message}</p> : null}</div>

    <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{[{ label: "Knowledge sources", value: data.sources }, { label: "Indexed chunks", value: data.chunks }, { label: "AI requests", value: data.requests }, { label: "Feedback terbuka", value: data.openFeedback }, { label: "Input tokens", value: data.inputTokens }, { label: "Output tokens", value: data.outputTokens }, { label: "Index jobs gagal", value: data.failedJobs }, { label: "Biaya", value: data.costAvailable ? "Price card tersedia" : "Price card belum ada" }].map((item) => <article key={item.label} className="rounded-2xl border border-slate-200 bg-white p-5"><p className="text-xs font-bold uppercase tracking-wide text-slate-400">{item.label}</p><p className="mt-2 text-2xl font-black text-slate-950">{item.value}</p></article>)}</section>

    <section className="rounded-2xl border border-slate-200 bg-white p-5"><h2 className="text-lg font-black">Provider & approval gate</h2><form onSubmit={submitProvider} className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-4"><select className={fieldClass} value={provider.id ?? ""} onChange={(event) => loadProvider(event.target.value)}><option value="">Provider baru</option>{config.data?.providers.map((item) => <option key={item.id} value={item.id}>{item.name} / {item.model}</option>)}</select>{(["name", "baseUrl", "model", "secretEnvKey", "contextLimit", "priceInput", "priceOutput", "currency", "priceCardVersion"] as const).map((key) => <input key={key} className={fieldClass} required={["name", "baseUrl", "model", "secretEnvKey", "contextLimit"].includes(key)} type={["contextLimit", "priceInput", "priceOutput"].includes(key) ? "number" : "text"} step={key.startsWith("price") ? "0.000001" : undefined} placeholder={key} value={provider[key]} onChange={(event) => setProvider((current) => ({ ...current, [key]: event.target.value }))} />)}<div className="md:col-span-2 xl:col-span-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">{(["streaming", "structuredOutput", "usage", "privacyApproved", "retentionPolicyRecorded", "trainingPolicyRecorded", "slaRecorded", "pricingStatusRecorded", "enabled", "isDefault"] as const).map((key) => <label key={key} className="flex items-center gap-2 rounded-lg bg-slate-50 p-2 text-xs font-bold"><input type="checkbox" checked={provider[key]} onChange={(event) => setProvider((current) => ({ ...current, [key]: event.target.checked }))} />{key}</label>)}</div><button disabled={updateProvider.isPending} className={buttonClass}>Simpan provider</button></form></section>

    <section className="grid gap-5 lg:grid-cols-2"><div className="rounded-2xl border border-slate-200 bg-white p-5"><h2 className="text-lg font-black">Feature limits</h2><select className={`${fieldClass} mt-3`} value={featureId} onChange={(event) => setFeatureId(event.target.value)}><option value="">Pilih feature</option>{config.data?.features.filter((item) => item.feature !== "__global__").map((item) => <option key={item.id} value={item.id}>{item.feature} · {item.enabled ? "aktif" : "off"}</option>)}</select>{selectedFeature ? <div className="mt-3 space-y-2 text-sm"><p>{selectedFeature.dailyLimit}/hari · {selectedFeature.inputTokenLimit} input · {selectedFeature.outputTokenLimit} output · model {selectedFeature.modelOverride ?? "provider default"}</p><div className="flex gap-2"><button className={buttonClass} onClick={() => updateFeature.mutate({ feature: selectedFeature.feature, packageId: selectedFeature.packageId, enabled: !selectedFeature.enabled, dailyLimit: selectedFeature.dailyLimit, inputTokenLimit: selectedFeature.inputTokenLimit, outputTokenLimit: selectedFeature.outputTokenLimit, providerConfigId: selectedFeature.providerConfigId, promptVersionId: selectedFeature.promptVersionId, modelOverride: selectedFeature.modelOverride })}>{selectedFeature.enabled ? "Disable" : "Enable"}</button><button className={buttonClass} onClick={() => { const dailyLimit = Number(window.prompt("Request per user per hari", String(selectedFeature.dailyLimit))); const inputTokenLimit = Number(window.prompt("Input token per user per hari", String(selectedFeature.inputTokenLimit))); const outputTokenLimit = Number(window.prompt("Output token per user per hari", String(selectedFeature.outputTokenLimit))); const modelOverride = window.prompt("Model override (kosong = provider default)", selectedFeature.modelOverride ?? ""); if (dailyLimit > 0 && inputTokenLimit > 0 && outputTokenLimit > 0 && modelOverride !== null) updateFeature.mutate({ feature: selectedFeature.feature, packageId: selectedFeature.packageId, enabled: selectedFeature.enabled, dailyLimit, inputTokenLimit, outputTokenLimit, providerConfigId: selectedFeature.providerConfigId, promptVersionId: selectedFeature.promptVersionId, modelOverride: modelOverride || null }); }}>Edit limit/model</button></div></div> : <p className="mt-3 text-sm text-slate-500">Pilih konfigurasi untuk mengubah status.</p>}</div><div className="rounded-2xl border border-slate-200 bg-white p-5"><h2 className="text-lg font-black">Prompt versions</h2><div className="mt-3 flex gap-2"><input className={fieldClass} value={promptFeature} onChange={(event) => setPromptFeature(event.target.value)} placeholder="feature"/><button className={buttonClass} disabled={promptText.length < 20} onClick={() => createPrompt.mutate({ feature: promptFeature, prompt: promptText })}>Buat draft</button></div><textarea className={`${fieldClass} mt-2 min-h-28`} value={promptText} onChange={(event) => setPromptText(event.target.value)} placeholder="System prompt immutable…" />{operations.data?.prompts.slice(0, 10).map((item) => <div key={item.id} className="mt-2 flex items-center justify-between rounded-lg bg-slate-50 p-2 text-xs"><span>{item.feature} v{item.version} · {item.status} · {item.checksum.slice(0, 10)}</span>{item.status !== "active" ? <button className="font-black text-orange-700" onClick={() => activatePrompt.mutate({ id: item.id })}>Aktifkan</button> : null}</div>)}</div></section>

    <section className="rounded-2xl border border-slate-200 bg-white p-5"><h2 className="text-lg font-black">Package & entitlement</h2><div className="mt-4 grid gap-5 lg:grid-cols-3"><form className="space-y-2" onSubmit={(event) => { event.preventDefault(); createPackage.mutate({ code: packageCode, name: packageName }); }}><h3 className="text-sm font-bold">Buat package</h3><input className={fieldClass} value={packageCode} onChange={(event) => setPackageCode(event.target.value)} placeholder="kode-package" required/><input className={fieldClass} value={packageName} onChange={(event) => setPackageName(event.target.value)} placeholder="Nama package" required/><button className={buttonClass}>Buat</button></form><form className="space-y-2" onSubmit={(event) => { event.preventDefault(); setPackageFeatureMutation.mutate({ packageId, feature: packageFeature, enabled: true }); }}><h3 className="text-sm font-bold">Aktifkan feature package</h3><select className={fieldClass} value={packageId} onChange={(event) => setPackageId(event.target.value)} required><option value="">Pilih package</option>{config.data?.packages.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select><input className={fieldClass} value={packageFeature} onChange={(event) => setPackageFeature(event.target.value)} required/><button className={buttonClass}>Simpan feature</button></form><form className="space-y-2" onSubmit={(event) => { event.preventDefault(); assignPackage.mutate({ userId: assignmentUserId, packageId: assignmentPackageId, expiresAt: assignmentExpiry ? new Date(assignmentExpiry) : null }); }}><h3 className="text-sm font-bold">Assign ke user</h3><select className={fieldClass} value={assignmentUserId} onChange={(event) => setAssignmentUserId(event.target.value)} required><option value="">Pilih user</option>{operations.data?.eligibleUsers.map((item) => <option key={item.id} value={item.id}>{item.email}</option>)}</select><select className={fieldClass} value={assignmentPackageId} onChange={(event) => setAssignmentPackageId(event.target.value)} required><option value="">Pilih package</option>{config.data?.packages.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select><input className={fieldClass} type="datetime-local" value={assignmentExpiry} onChange={(event) => setAssignmentExpiry(event.target.value)}/><button className={buttonClass}>Assign</button></form></div><div className="mt-4 grid gap-2 md:grid-cols-2">{config.data?.packages.map((item) => <div key={item.id} className="flex items-center justify-between gap-3 rounded-lg border border-slate-100 p-3 text-xs"><span><strong>{item.name}</strong> · {item.code} · {item.isActive ? "aktif" : "nonaktif"}</span><div className="flex gap-2"><button className="font-black text-slate-700" onClick={() => { const name = window.prompt("Nama package", item.name); const description = window.prompt("Deskripsi package", item.description ?? ""); if (name && description !== null) updatePackage.mutate({ id: item.id, name, description: description || null, isActive: item.isActive }); }}>Edit</button><button className="font-black text-orange-700" onClick={() => updatePackage.mutate({ id: item.id, name: item.name, description: item.description, isActive: !item.isActive })}>{item.isActive ? "Nonaktifkan" : "Aktifkan"}</button></div></div>)}</div><div className="mt-4 grid gap-2 text-xs text-slate-600 md:grid-cols-2"><div>{operations.data?.packageFeatures.map((item) => <div key={item.id} className="mt-1 flex items-center justify-between rounded-lg bg-slate-50 p-2"><span>{item.feature} · {item.enabled ? "aktif" : "off"} · {item.dailyLimit ?? "default"}/hari</span><button className="font-black text-orange-700" onClick={() => { const daily = window.prompt("Request limit (kosong = default)", item.dailyLimit === null ? "" : String(item.dailyLimit)); const input = window.prompt("Input token limit (kosong = default)", item.inputTokenLimit === null ? "" : String(item.inputTokenLimit)); const output = window.prompt("Output token limit (kosong = default)", item.outputTokenLimit === null ? "" : String(item.outputTokenLimit)); if (daily !== null && input !== null && output !== null) setPackageFeatureMutation.mutate({ packageId: item.packageId, feature: item.feature, enabled: !item.enabled, dailyLimit: daily ? Number(daily) : null, inputTokenLimit: input ? Number(input) : null, outputTokenLimit: output ? Number(output) : null }); }}>{item.enabled ? "Disable" : "Enable"}</button></div>)}</div><div>{operations.data?.assignments.slice(0, 10).map((item) => <div key={item.id} className="mt-1 flex items-center justify-between gap-2"><span>{item.userEmail} → {item.packageName} · {item.expiresAt ? new Date(item.expiresAt).toLocaleDateString("id-ID") : "tanpa expiry"}</span>{(!item.expiresAt || new Date(item.expiresAt) > new Date()) ? <button className="font-black text-rose-700" onClick={() => revokePackageAssignment.mutate({ id: item.id })}>Revoke</button> : null}</div>)}</div></div></section>

    <section className="rounded-2xl border border-slate-200 bg-white p-5"><h2 className="text-lg font-black">Source eligibility</h2><p className="mt-1 text-sm text-slate-500">Rights approval membuka staging index. Publication memerlukan eval yang lulus pada generation terkini.</p><div className="mt-4 overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="border-b text-slate-500"><th className="py-2">Sumber</th><th>Module</th><th>Rights</th><th>Stage</th><th>Publish</th><th>Aksi</th></tr></thead><tbody>{sources.data?.map((source) => <tr key={source.id} className="border-b border-slate-100"><td className="py-3 font-semibold">{source.title}</td><td>{source.module}</td><td><span className="font-semibold">{source.rightsStatus}</span>{rightsReviewDate(source.metadata) ? <span className="block text-xs text-slate-500">Review {rightsReviewDate(source.metadata)}</span> : null}</td><td>{source.indexEligible ? "eligible" : "blocked"}</td><td>{source.published ? "live" : "off"}</td><td><div className="flex flex-wrap gap-3"><button className="font-black text-orange-700" onClick={() => verifySourceRights(source)}>{source.rightsStatus === "verified" ? "Renew rights" : "Verify rights"}</button><button className="font-black text-rose-700" onClick={() => changeSourceStatus(source)}>Set status</button>{source.indexEligible ? <button className="font-black text-violet-700" onClick={() => startIndex.mutate({ sourceId: source.id })}>Reindex</button> : null}{source.indexEligible && !source.published ? <button className="font-black text-emerald-700" onClick={() => updateSource.mutate({ id: source.id, rightsStatus: "verified", rightsEvidence: source.rightsEvidence, indexEligible: true, published: true })}>Publish</button> : null}</div></td></tr>)}</tbody></table></div></section>

    <section className="grid gap-5 lg:grid-cols-2"><div className="rounded-2xl border border-slate-200 bg-white p-5"><h2 className="text-lg font-black">Index jobs</h2>{operations.data?.jobs.slice(0, 20).map((job) => <div key={job.id} className="mt-2 rounded-lg bg-slate-50 p-3 text-xs"><div className="flex justify-between gap-3"><span><strong>{job.sourceTitle}</strong> · {job.status} · attempt {job.attempts}</span>{job.status === "failed" ? <button className="font-black text-orange-700" onClick={() => retryIndex.mutate({ id: job.id })}>Retry</button> : null}</div>{job.errorSummary ? <p className="mt-1 text-rose-700">{job.errorSummary}</p> : null}</div>)}</div><div className="rounded-2xl border border-slate-200 bg-white p-5"><h2 className="text-lg font-black">Feedback dengan consent</h2>{feedback.data?.map((item) => <div key={item.id} className="mt-2 rounded-lg bg-slate-50 p-3 text-xs"><p>Rating {item.rating}/5 · {item.reason ?? "Tanpa alasan"}</p><select className={`${fieldClass} mt-2`} value={item.status} onChange={(event) => updateFeedback.mutate({ id: item.id, status: event.target.value as "new" | "reviewing" | "resolved" | "dismissed" })}><option value="new">new</option><option value="reviewing">reviewing</option><option value="resolved">resolved</option><option value="dismissed">dismissed</option></select></div>)}{feedback.data?.length === 0 ? <p className="mt-3 text-sm text-slate-500">Tidak ada feedback yang dapat ditinjau.</p> : null}</div></section>

    <section className="rounded-2xl border border-slate-200 bg-white p-5"><h2 className="text-lg font-black">Release eval evidence</h2><p className="mt-1 text-sm text-slate-500">Jalankan corpus nyata dengan <code>npm run ai:eval:run</code>, review output yang terikat hash, lalu bangun payload dengan <code>npm run ai:eval:build</code>. Server memverifikasi HMAC, checksum source, dan completed index generation.</p><textarea className={`${fieldClass} mt-3 min-h-40 font-mono text-xs`} value={evalPayload} onChange={(event) => setEvalPayload(event.target.value)} placeholder='{"sourceId":"…","indexJobId":"…"}'/><button className={`${buttonClass} mt-2`} disabled={!evalPayload || runEval.isPending} onClick={() => { try { setLocalError(null); runEval.mutate(JSON.parse(evalPayload) as EvalSubmission); } catch { setLocalError("Payload eval bukan JSON valid."); } }}>Verifikasi & catat eval</button><div className="mt-4 space-y-2">{evalRuns.data?.map((run) => <div key={run.id} className={`rounded-xl p-3 text-sm ${run.action === "eval.pass" ? "bg-emerald-50 text-emerald-900" : "bg-rose-50 text-rose-900"}`}><strong>{run.action === "eval.pass" ? "PASS" : "FAIL"}</strong> · source {run.sourceId} · {new Date(run.createdAt).toLocaleString("id-ID")}</div>)}</div></section>

    <section className="grid gap-5 lg:grid-cols-2"><div className="rounded-2xl border border-slate-200 bg-white p-5"><h2 className="text-lg font-black">Retrieval & usage</h2><p className="mt-3 text-sm text-slate-600">{retrieval.data ? `${retrieval.data.chunks} chunks · ${retrieval.data.indexedSources} sources · ${retrieval.data.protectedChunks} protected` : "Memuat metric…"}</p>{usage.data?.slice(0, 8).map((item) => <p key={item.id} className="mt-2 text-xs text-slate-600">{item.feature} · {item.model} · {item.inputTokens}/{item.outputTokens} token · {item.status}</p>)}</div><div className="rounded-2xl border border-slate-200 bg-white p-5"><h2 className="text-lg font-black">Audit log</h2>{operations.data?.audit.slice(0, 20).map((item) => <details key={item.id} className="mt-2 rounded-lg bg-slate-50 p-3 text-xs"><summary className="cursor-pointer font-bold">{item.action} · {item.targetType} · {new Date(item.createdAt).toLocaleString("id-ID")}</summary><pre className="mt-2 overflow-auto whitespace-pre-wrap">{JSON.stringify({ targetId: item.targetId, before: item.before, after: item.after }, null, 2)}</pre></details>)}</div></section>
    <section className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-lg font-black">Pilot online readiness · 30 hari</h2><p className="mt-1 text-sm text-slate-500">Fail-closed sampai volume pilot, latency, feedback, dan provider reliability memenuhi release threshold.</p></div>{onlineReadiness.data ? <span className={`rounded-full px-3 py-1 text-xs font-black ${onlineReadiness.data.passed ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-900"}`}>{onlineReadiness.data.passed ? "PASS" : "BELUM SIAP"}</span> : null}</div>
      {onlineReadiness.isLoading ? <p className="mt-4 text-sm text-slate-500">Menghitung metrik pilot…</p> : null}
      {onlineReadiness.error ? <p className="mt-4 text-sm text-rose-700">Metrik online gagal dimuat. <button type="button" className="font-black underline" onClick={() => onlineReadiness.refetch()}>Coba lagi</button></p> : null}
      {onlineReadiness.data ? <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{[
        { label: "Sample provider", value: `${onlineReadiness.data.metrics.completedRequests}/${onlineReadiness.data.thresholds.minimumCompletedRequests}`, pass: onlineReadiness.data.checks.minimumCompletedRequests },
        { label: "Sample TTFT", value: `${onlineReadiness.data.metrics.ttftSamples}/${onlineReadiness.data.thresholds.minimumCompletedRequests}`, pass: onlineReadiness.data.checks.minimumTtftSamples },
        { label: "Sample completion", value: `${onlineReadiness.data.metrics.completionSamples}/${onlineReadiness.data.thresholds.minimumCompletedRequests}`, pass: onlineReadiness.data.checks.minimumCompletionSamples },
        { label: "Sample feedback", value: `${onlineReadiness.data.metrics.ratedFeedback}/${onlineReadiness.data.thresholds.minimumRatedFeedback}`, pass: onlineReadiness.data.checks.minimumRatedFeedback },
        { label: "p95 TTFT tervalidasi", value: onlineReadiness.data.metrics.ttftP95Ms === null ? "Belum ada" : `${Math.round(onlineReadiness.data.metrics.ttftP95Ms)} ms`, pass: onlineReadiness.data.checks.ttftP95 },
        { label: "p95 completion", value: onlineReadiness.data.metrics.completionP95Ms === null ? "Belum ada" : `${Math.round(onlineReadiness.data.metrics.completionP95Ms)} ms`, pass: onlineReadiness.data.checks.completionP95 },
        { label: "Helpful", value: onlineReadiness.data.metrics.helpfulRate === null ? "Belum ada" : `${Math.round(onlineReadiness.data.metrics.helpfulRate * 1000) / 10}%`, pass: onlineReadiness.data.checks.helpfulRate },
        { label: "Bad answer", value: onlineReadiness.data.metrics.badAnswerRate === null ? "Belum ada" : `${Math.round(onlineReadiness.data.metrics.badAnswerRate * 1000) / 10}%`, pass: onlineReadiness.data.checks.badAnswerRate },
        { label: "Provider error", value: onlineReadiness.data.metrics.providerErrorRate === null ? "Belum ada" : `${Math.round(onlineReadiness.data.metrics.providerErrorRate * 1000) / 10}%`, pass: onlineReadiness.data.checks.providerErrorRate },
      ].map((item) => <article key={item.label} className={`rounded-xl p-3 ${item.pass ? "bg-emerald-50 text-emerald-900" : "bg-amber-50 text-amber-950"}`}><p className="text-xs font-bold uppercase tracking-wide opacity-70">{item.label}</p><p className="mt-1 text-lg font-black">{item.value}</p></article>)}</div> : null}
    </section>
  </main>;
}
