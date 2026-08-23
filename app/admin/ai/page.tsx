"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */

import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  ArrowPathIcon,
  ArrowUturnLeftIcon,
  ArrowsRightLeftIcon,
  BeakerIcon,
  ChartBarSquareIcon,
  ChatBubbleLeftRightIcon,
  CheckCircleIcon,
  EyeIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  PencilSquareIcon,
  PlayIcon,
  RocketLaunchIcon,
} from "@heroicons/react/24/outline";
import { trpc } from "@/lib/trpc/client";
import { buildConversationTitle } from "@/lib/ai/conversation-title";

type Section = "overview" | "conversations" | "feedback" | "usage";
const nav = [
  ["overview", "Overview", ChartBarSquareIcon],
  ["conversations", "Conversations", ChatBubbleLeftRightIcon],
  ["feedback", "Feedback", CheckCircleIcon],
  ["usage", "Usage & Cost", ChartBarSquareIcon],
] as const;
const fmtDate = (value: Date | string | null | undefined) =>
  value
    ? new Intl.DateTimeFormat("id-ID", {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(new Date(value))
    : "—";

function Panel({
  title,
  eyebrow,
  children,
  action,
}: {
  title: string;
  eyebrow?: ReactNode;
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_8px_30px_rgba(31,41,55,0.04)]">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          {eyebrow && (
            <p className="mb-1 text-[10px] font-bold uppercase tracking-[.18em] text-orange-600">
              {eyebrow}
            </p>
          )}
          <h2 className="text-base font-bold text-slate-900">{title}</h2>
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}
function Empty({ text }: { text: string }) {
  return (
    <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-6 text-center text-sm text-slate-500">
      {text}
    </div>
  );
}
function Metric({
  label,
  value,
  detail,
  alert = false,
}: {
  label: string;
  value: string | number;
  detail: string;
  alert?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium text-slate-500">{label}</p>
        <span
          className={`h-2 w-2 rounded-full ${alert ? "bg-amber-500" : "bg-orange-400"}`}
        />
      </div>
      <p className="mt-3 text-2xl font-black tracking-tight text-slate-900">
        <span className={alert ? "text-amber-700" : undefined}>{value}</span>
      </p>
      <p className="mt-1 text-[11px] text-slate-400">{detail}</p>
    </div>
  );
}
function Status({
  label,
  ok,
  detail,
}: {
  label: string;
  ok: boolean;
  detail: string;
}) {
  return (
    <div className="flex items-center justify-between border-b border-slate-100 pb-3 last:border-0 last:pb-0">
      <div className="flex items-center gap-2 text-sm font-semibold">
        <span
          className={`h-2 w-2 rounded-full ${ok ? "bg-emerald-500" : "bg-amber-400"}`}
        />
        {label}
      </div>
      <span className="text-xs text-slate-500">{detail}</span>
    </div>
  );
}

export default function AdminAiPage() {
  const [section, setSection] = useState<Section>("overview");
  const [activityDays, setActivityDays] = useState<7 | 30 | 90>(7);
  const [usageDays, setUsageDays] = useState<7 | 30 | 90>(7);
  const [activityMetric, setActivityMetric] = useState<
    "requests" | "users" | "conversations" | "successRate"
  >("requests");
  const dashboard = trpc.adminAi.getDashboard.useQuery();
  const feedback = trpc.adminAi.getFeedbackQueue.useQuery();
  const usage = trpc.adminAi.getUsage.useQuery({ limit: 100 });
  const usageSummary = trpc.adminAi.getUsageSummary.useQuery({
    days: usageDays,
  });
  const activity = trpc.adminAi.getActivityTrend.useQuery({
    days: activityDays,
  });
  const conversations = trpc.adminAi.getConversationLogs.useQuery({
    limit: 50,
  });
  const conversationStats = trpc.adminAi.getConversationStats.useQuery();
  const utils = trpc.useUtils();
  const updateFeedback = trpc.adminAi.updateFeedbackStatus.useMutation({
    onSuccess: () => void utils.adminAi.getFeedbackQueue.invalidate(),
  });
  const reviewFeedback = trpc.adminAi.getConversationReview.useMutation();
  const modeForFeature = (feature: string) =>
    feature === "generated_practice" || feature === "practice"
      ? "practice"
      : feature === "conversation"
        ? "conversation"
        : feature === "review" || feature === "planner"
          ? "review"
          : "tutor";
  const usageByMode = useMemo(
    () =>
      (usage.data ?? []).reduce<Record<string, number>>((out, item) => {
        const mode = modeForFeature(item.mode ?? item.feature);
        out[mode] = (out[mode] ?? 0) + 1;
        return out;
      }, {}),
    [usage.data],
  );
  const usageByAction = useMemo(
    () =>
      (usage.data ?? []).reduce<Record<string, number>>((out, item) => {
        out[item.feature] = (out[item.feature] ?? 0) + 1;
        return out;
      }, {}),
    [usage.data],
  );
  const totalUsage = Object.values(usageByMode).reduce((a, b) => a + b, 0);
  const successRate = usage.data?.length
    ? Math.round(
        (usage.data.filter((x) => x.status === "success").length /
          usage.data.length) *
          100,
      )
    : null;
  const failedRequests = (usage.data ?? []).filter(
    (item) => item.status !== "success" && item.status !== "reserved",
  ).length;
  const slowResponses = (usage.data ?? []).filter(
    (item) => Number(item.latencyMs) > 5_000,
  ).length;
  const current = nav.find((item) => item[0] === section) ?? nav[0];
  const retry = () =>
    void Promise.all([
      dashboard.refetch(),
      feedback.refetch(),
      usage.refetch(),
      usageSummary.refetch(),
      activity.refetch(),
      conversations.refetch(),
      conversationStats.refetch(),
    ]);
  return (
    <div className="min-h-[calc(100vh-2rem)] bg-[#f6f8fa] text-slate-900">
      <div className="mx-auto max-w-[1600px] p-3 sm:p-5 lg:p-7">
        <main className="min-w-0">
          <header className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[.18em] text-orange-600">
                  AI Control Center · Administration
                </p>
                <h1 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">
                  {current[1]}
                </h1>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-500">
                Total data
              </span>
              <button
                onClick={retry}
                className="rounded-xl border border-slate-200 bg-white p-2 text-slate-500 hover:text-orange-600"
                aria-label="Muat ulang data"
              >
                <ArrowPathIcon className="h-5 w-5" />
              </button>
            </div>
          </header>
          <nav
            aria-label="Navigasi AI"
            className="mb-5 flex gap-1 overflow-x-auto rounded-2xl border border-slate-200 bg-white p-1.5 shadow-[0_8px_30px_rgba(31,41,55,0.04)]"
          >
            {nav.map(([id, label, Icon]) => (
              <button
                key={id}
                onClick={() => setSection(id)}
                className={`flex shrink-0 items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold transition ${section === id ? "bg-orange-500 text-white shadow-sm" : "text-slate-600 hover:bg-orange-50 hover:text-orange-700"}`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            ))}
          </nav>
          {(dashboard.isLoading || activity.isLoading) && (
            <div
              role="status"
              className="mb-5 rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-500"
            >
              Memuat AI control center…
            </div>
          )}
          {(dashboard.error || activity.error) && (
            <div
              role="alert"
              className="mb-5 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700"
            >
              Sebagian data gagal dimuat.{" "}
              <button onClick={retry} className="font-bold underline">
                Coba lagi
              </button>
            </div>
          )}
          {section === "overview" && (
            <Overview
              data={dashboard.data}
              usageByMode={usageByMode}
              totalUsage={totalUsage}
              successRate={successRate}
              activity={activity.data ?? []}
              usageByAction={usageByAction}
              activityDays={activityDays}
              setActivityDays={setActivityDays}
              activityMetric={activityMetric}
              setActivityMetric={setActivityMetric}
              failedRequests={failedRequests}
              slowResponses={slowResponses}
              feedback={feedback.data ?? []}
              onNavigate={setSection}
            />
          )}
          {section === "conversations" && (
            <Conversations
              rows={conversations.data ?? []}
              stats={conversationStats.data}
            />
          )}
          {section === "feedback" && (
            <Feedback
              rows={feedback.data ?? []}
              update={updateFeedback}
              review={reviewFeedback}
            />
          )}
          {section === "usage" && (
            <Usage
              rows={usage.data ?? []}
              summary={usageSummary.data}
              days={usageDays}
              setDays={setUsageDays}
            />
          )}
        </main>
      </div>
    </div>
  );
}

function Overview({
  data,
  usageByMode,
  totalUsage,
  successRate,
  activity,
  usageByAction,
  activityDays,
  setActivityDays,
  activityMetric,
  setActivityMetric,
  failedRequests,
  slowResponses,
  feedback,
  onNavigate,
}: {
  data: any;
  usageByMode: Record<string, number>;
  totalUsage: number;
  successRate: number | null;
  activity: Array<{
    day: string;
    requests: number;
    users: number;
    tokens: number;
    conversations: number;
    successRate: number;
    avgLatencyMs: number;
  }>;
  usageByAction: Record<string, number>;
  activityDays: 7 | 30 | 90;
  setActivityDays: (days: 7 | 30 | 90) => void;
  activityMetric: "requests" | "users" | "conversations" | "successRate";
  setActivityMetric: (
    metric: "requests" | "users" | "conversations" | "successRate",
  ) => void;
  failedRequests: number;
  slowResponses: number;
  feedback: any[];
  onNavigate: (section: Section) => void;
}) {
  const modes = ["tutor", "practice", "conversation", "review"];
  const metricValue = (item: (typeof activity)[number]) =>
    activityMetric === "users"
      ? Number(item.users)
      : activityMetric === "conversations"
        ? Number(item.conversations)
        : activityMetric === "successRate"
          ? Number(item.successRate)
          : item.requests;
  const maxMetric = Math.max(1, ...activity.map(metricValue));
  const avgLatency = activity.length
    ? Math.round(
        activity.reduce((sum, item) => sum + Number(item.avgLatencyMs), 0) /
          activity.length,
      )
    : null;
  const actionLabels: Record<string, string> = {
    tutor: "Jelaskan materi",
    ask_question: "Tanya Tutor",
    generated_practice: "Generate practice",
    conversation: "Conversation",
    review: "Review mistakes",
    planner: "Learning plan",
  };
  const topActions = Object.entries(usageByAction)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);
  const positiveFeedback = feedback.filter(
    (item) => Number(item.rating) >= 4,
  ).length;
  const negativeFeedback = feedback.filter(
    (item) => Number(item.rating) <= 2,
  ).length;
  const totalRatedFeedback = positiveFeedback + negativeFeedback;
  const positiveRate = totalRatedFeedback
    ? Math.round((positiveFeedback / totalRatedFeedback) * 100)
    : null;
  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <Metric
          label="Active AI users"
          value={data?.activeUsers ?? "—"}
          detail="Distinct users dari usage events"
        />
        <Metric
          label="Conversations"
          value={data?.conversations ?? 0}
          detail="AI sessions tercatat"
        />
        <Metric
          label="AI Requests"
          value={data?.requests ?? 0}
          detail="Total request tercatat"
        />
        <Metric
          label="Helpful feedback"
          value={positiveRate === null ? "—" : `${positiveRate}%`}
          detail={
            totalRatedFeedback
              ? `Based on ${totalRatedFeedback} ratings`
              : "Belum ada rating"
          }
        />
        <Metric
          label="Success rate"
          value={successRate === null ? "—" : `${successRate}%`}
          detail={
            failedRequests
              ? `${failedRequests} failed responses`
              : "No failed events"
          }
          alert={successRate !== null && successRate < 90}
        />
      </div>
      <div className="grid gap-5 xl:grid-cols-[1.5fr_1fr]">
        <Panel
          title="AI activity"
          eyebrow="Operational trend"
          action={
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={activityMetric}
                onChange={(event) =>
                  setActivityMetric(event.target.value as typeof activityMetric)
                }
                className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-bold text-slate-600"
                aria-label="Metric activity"
              >
                <option value="requests">Requests</option>
                <option value="users">Users</option>
                <option value="conversations">Conversations</option>
                <option value="successRate">Success rate</option>
              </select>
              <select
                value={activityDays}
                onChange={(event) =>
                  setActivityDays(Number(event.target.value) as 7 | 30 | 90)
                }
                className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-bold text-slate-600"
                aria-label="Rentang activity"
              >
                <option value={7}>7 hari</option>
                <option value={30}>30 hari</option>
                <option value={90}>90 hari</option>
              </select>
            </div>
          }
        >
          {activity.length === 0 ? (
            <Empty text="Belum ada activity trend." />
          ) : (
            <div className="space-y-4">
              <ActivityChart
                activity={activity}
                metric={activityMetric}
                max={maxMetric}
              />
              <div className="flex flex-wrap gap-4 text-xs text-slate-500">
                <span>
                  <b className="text-slate-900">
                    {activity.reduce((sum, item) => sum + item.requests, 0)}
                  </b>{" "}
                  requests
                </span>
                <span>
                  <b className="text-slate-900">
                    {activity.reduce((sum, item) => sum + item.users, 0)}
                  </b>{" "}
                  users
                </span>
                <span>
                  <b className="text-slate-900">
                    {activity.reduce(
                      (sum, item) => sum + item.conversations,
                      0,
                    )}
                  </b>{" "}
                  conversations
                </span>
                <span>
                  Avg response{" "}
                  <b className="text-slate-900">
                    {avgLatency === null
                      ? "—"
                      : `${(avgLatency / 1000).toFixed(1)} s`}
                  </b>
                  {avgLatency !== null && avgLatency > 5000 ? (
                    <span className="font-bold text-amber-600">Slow</span>
                  ) : null}
                </span>
              </div>
            </div>
          )}
        </Panel>
        <Panel title="AI service health" eyebrow="Operational status">
          <div className="space-y-3">
            <Status
              label="AI service"
              ok={Boolean(
                data?.globalEnabled &&
                data?.environmentEnabled &&
                !failedRequests,
              )}
              detail={
                !data?.globalEnabled || !data?.environmentEnabled
                  ? "Disabled"
                  : failedRequests
                    ? "Degraded"
                    : "Operational"
              }
            />
            <p className="border-t border-slate-100 pt-3 text-xs leading-5 text-slate-500">
              {failedRequests
                ? "Beberapa respons AI mungkin gagal atau lebih lambat. Detail teknis tersedia di observability developer."
                : "Tidak ada gangguan layanan yang terdeteksi pada periode ini."}
            </p>
          </div>
        </Panel>
      </div>
      <div className="grid gap-5 xl:grid-cols-[1.25fr_1fr]">
        <Panel title="Usage by mode" eyebrow="Operational picture">
          <div className="space-y-4">
            {modes.map((mode) => {
              const count = usageByMode[mode] ?? 0;
              return (
                <div key={mode}>
                  <div className="mb-1 flex justify-between text-xs font-semibold">
                    <span className="capitalize">{mode}</span>
                    <span className="text-slate-400">{count} requests</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100">
                    <div
                      className={`h-2 rounded-full bg-orange-400 ${count === 0 ? "hidden" : ""}`}
                      style={{
                        width: totalUsage
                          ? `${(count / totalUsage) * 100}%`
                          : "0%",
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Panel>
        <Panel title="Needs attention" eyebrow="Actionable queue">
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-slate-600">AI service</span>
              <b
                className={
                  failedRequests ? "text-amber-600" : "text-emerald-600"
                }
              >
                {failedRequests ? "Degraded" : "Operational"}
              </b>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-600">Feedback awaiting review</span>
              <b
                className={
                  data?.openFeedback ? "text-amber-600" : "text-emerald-600"
                }
              >
                {data?.openFeedback ?? 0}
              </b>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-600">Slow responses</span>
              <b
                className={
                  slowResponses ? "text-amber-600" : "text-emerald-600"
                }
              >
                {slowResponses}
              </b>
            </div>
            <p className="pt-1 text-xs text-slate-400">
              Detail error teknis tersedia di observability developer.
            </p>
          </div>
        </Panel>
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        <Panel title="Top AI actions">
          <div className="space-y-2">
            {topActions.length === 0 ? (
              <Empty text="Belum ada action tercatat." />
            ) : (
              topActions.map(([action, count]) => (
                <div
                  key={action}
                  className="flex justify-between border-b border-slate-100 py-2 text-sm last:border-0"
                >
                  <span className="text-slate-600">
                    {actionLabels[action] ?? action}
                  </span>
                  <b>{count}</b>
                </div>
              ))
            )}
          </div>
        </Panel>
        <Panel title="Recent activity">
          <div className="grid grid-cols-2 gap-3">
            <Metric
              label="Requests today"
              value={activity.at(-1)?.requests ?? 0}
              detail="Latest activity day"
            />
            <Metric
              label="Users today"
              value={activity.at(-1)?.users ?? 0}
              detail="Distinct learners"
            />
          </div>
        </Panel>
        <Panel title="User feedback">
          <div className="flex items-end gap-5">
            <div>
              <p className="text-xs font-bold text-emerald-600">👍 Helpful</p>
              <p className="mt-1 text-3xl font-black">{positiveFeedback}</p>
            </div>
            <div>
              <p className="text-xs font-bold text-rose-600">👎 Needs review</p>
              <p className="mt-1 text-3xl font-black">{negativeFeedback}</p>
            </div>
          </div>
          <p className="mt-3 text-sm text-slate-500">
            {positiveRate === null
              ? "Belum ada rating"
              : `${positiveRate}% positive feedback`}
          </p>
          <button
            type="button"
            onClick={() => onNavigate("feedback")}
            className="mt-4 text-xs font-bold text-orange-700 hover:text-orange-800"
          >
            Review feedback →
          </button>
        </Panel>
      </div>
    </div>
  );
}

function modeForAdminFeature(feature: string) {
  if (feature === "generated_practice" || feature === "practice")
    return "Practice";
  if (feature === "conversation") return "Conversation";
  if (feature === "review" || feature === "planner") return "Review";
  return "Tutor";
}

function ActivityChart({
  activity,
  metric,
  max,
}: {
  activity: Array<{
    day: string;
    requests: number;
    tokens: number;
    users: number;
    conversations: number;
    successRate: number;
    avgLatencyMs: number;
  }>;
  metric: "requests" | "users" | "conversations" | "successRate";
  max: number;
}) {
  const value = (item: (typeof activity)[number]) =>
    metric === "users"
      ? Number(item.users)
      : metric === "conversations"
        ? Number(item.conversations)
        : metric === "successRate"
          ? Number(item.successRate)
          : item.requests;
  const points = activity.map((item, index) => {
    const x =
      activity.length === 1 ? 320 : 34 + (index / (activity.length - 1)) * 572;
    const y = 142 - (value(item) / max) * 112;
    return { item, x, y };
  });
  const line = points.map((point) => `${point.x},${point.y}`).join(" ");
  return (
    <div className="overflow-hidden rounded-xl bg-slate-50/70 p-2">
      <svg
        viewBox="0 0 640 180"
        className="h-44 w-full"
        role="img"
        aria-label={`AI activity trend ${metric}`}
      >
        {[30, 86, 142].map((y) => (
          <line
            key={y}
            x1="34"
            x2="606"
            y1={y}
            y2={y}
            stroke="currentColor"
            className="text-slate-200"
            strokeWidth="1"
          />
        ))}
        <polyline
          points={line}
          fill="none"
          stroke="#f97316"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {points.map(({ item, x, y }) => (
          <g key={item.day}>
            <circle
              cx={x}
              cy={y}
              r="4"
              fill="white"
              stroke="#f97316"
              strokeWidth="3"
            />
            <text
              x={x}
              y="166"
              textAnchor="middle"
              className="fill-slate-400 text-[10px]"
            >
              {item.day.slice(5)}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

// Retained temporarily as internal reference; Modes is no longer an admin surface.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function Modes({
  config,
  prompts,
  usage,
  onNavigate,
}: {
  config: any;
  prompts: any[];
  usage: any[];
  onNavigate: (section: Section) => void;
}) {
  const [editingMode, setEditingMode] = useState<string | null>(null);
  const [draft, setDraft] = useState({
    feature: "tutor",
    enabled: false,
    dailyLimit: 100,
    inputTokenLimit: 10000,
    outputTokenLimit: 2000,
    providerConfigId: "",
    promptVersionId: "",
    modelOverride: "",
  });
  const updateFeature = trpc.adminAi.updateFeature.useMutation({
    onSuccess: () => setEditingMode(null),
  });
  const providers = config?.providers ?? [];
  const definitions = [
    {
      id: "tutor",
      feature: "tutor",
      title: "Tutor Mode",
      purpose: "Penjelasan kontekstual dan Japanese umum.",
      scope: "Context + General Japanese",
      icon: "✦",
    },
    {
      id: "practice",
      feature: "generated_practice",
      title: "Practice Mode",
      purpose: "Latihan supplementary berbasis weakness.",
      scope: "Weakness + supplementary",
      icon: "⊞",
    },
    {
      id: "conversation",
      feature: "conversation",
      title: "Conversation Mode",
      purpose: "Simulasi percakapan & koreksi naturalness.",
      scope: "Scenario + Japanese",
      icon: "◌",
    },
    {
      id: "review",
      feature: "review",
      title: "Review Mode",
      purpose: "Review berbasis mistakes & progress.",
      scope: "Weakness + history",
      icon: "▤",
    },
  ];
  const findRow = (feature: string) =>
    config?.features?.find((item: any) => item.feature === feature) ??
    (feature === "tutor"
      ? config?.features?.find((item: any) => item.feature === "ask_question")
      : undefined);
  const getStatus = (row: any) =>
    !row ? "Not Configured" : row.enabled ? "Enabled" : "Disabled";
  const statusClass = (status: string) =>
    status === "Enabled"
      ? "bg-emerald-50 text-emerald-700"
      : status === "Disabled"
        ? "bg-rose-50 text-rose-700"
        : "bg-slate-100 text-slate-600";
  const beginEdit = (definition: (typeof definitions)[number]) => {
    const row = findRow(definition.feature);
    setDraft({
      feature: definition.feature,
      enabled: Boolean(row?.enabled),
      dailyLimit: row?.dailyLimit ?? 100,
      inputTokenLimit: row?.inputTokenLimit ?? 10000,
      outputTokenLimit: row?.outputTokenLimit ?? 2000,
      providerConfigId: row?.providerConfigId ?? "",
      promptVersionId: row?.promptVersionId ?? "",
      modelOverride: row?.modelOverride ?? "",
    });
    setEditingMode(definition.id);
  };
  const save = () =>
    updateFeature.mutate({
      feature: draft.feature,
      packageId: null,
      enabled: draft.enabled,
      dailyLimit: draft.dailyLimit,
      inputTokenLimit: draft.inputTokenLimit,
      outputTokenLimit: draft.outputTokenLimit,
      providerConfigId: draft.providerConfigId || null,
      promptVersionId: draft.promptVersionId || null,
      modelOverride: draft.modelOverride || null,
    });
  const matrix = [
    ["Platform context", "✓", "✓", "✓", "✓"],
    ["General Japanese", "✓", "—", "✓", "—"],
    ["Free-form answer", "✓", "—", "✓", "—"],
    ["Generated exercise", "—", "Supplementary", "—", "Supplementary"],
    [
      "Hint before answer",
      "—",
      "Supplementary",
      "Upon request",
      "Upon request",
    ],
    ["Auto correction", "✓", "Supplementary", "✓", "Supplementary"],
    ["Conversation continuation", "—", "—", "✓", "—"],
    ["Uses weak-topic history", "—", "✓", "—", "✓"],
    ["Stores learning mistakes", "—", "—", "—", "✓"],
    [
      "Mempengaruhi nilai resmi",
      "Tidak pernah",
      "Tidak pernah",
      "Tidak pernah",
      "Tidak pernah",
    ],
  ];
  return (
    <div className="space-y-5">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {definitions.map((definition) => {
          const row = findRow(definition.feature);
          const status = getStatus(row);
          const prompt = prompts.find(
            (item: any) => item.id === row?.promptVersionId,
          );
          const provider = providers.find(
            (item: any) => item.id === row?.providerConfigId,
          );
          const requests = usage.filter(
            (item: any) =>
              item.feature === definition.feature ||
              (definition.feature === "tutor" &&
                item.feature === "ask_question"),
          ).length;
          return (
            <Panel
              key={definition.id}
              title={definition.title}
              eyebrow={
                <span
                  className={`rounded-md px-2 py-1 normal-case tracking-normal ${statusClass(status)}`}
                >
                  {status}
                </span>
              }
            >
              <div className="mb-4 flex items-start gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-orange-50 text-lg text-orange-600">
                  {definition.icon}
                </span>
                <p className="text-sm leading-5 text-slate-500">
                  {definition.purpose}
                </p>
              </div>
              <dl className="space-y-2 text-xs">
                <ModeMeta
                  label="Model"
                  value={
                    row?.modelOverride ??
                    provider?.model?.split("/").pop() ??
                    "—"
                  }
                />
                <ModeMeta
                  label="Prompt"
                  value={prompt ? `v${prompt.version}` : "—"}
                />
                <ModeMeta label="Scope" value={definition.scope} />
                <ModeMeta
                  label="Limit"
                  value={row ? `${row.dailyLimit} / hari` : "— / hari"}
                />
                <ModeMeta
                  label="Usage (7 hari)"
                  value={`${requests} requests`}
                />
              </dl>
              <div className="mt-5 flex gap-2">
                <button
                  type="button"
                  onClick={() => beginEdit(definition)}
                  className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 hover:border-orange-300 hover:text-orange-700"
                >
                  {status === "Not Configured" ? "Configure" : "Edit"}
                </button>
                {status !== "Not Configured" ? (
                  <button
                    type="button"
                    onClick={() => {
                      beginEdit(definition);
                      setDraft((current) => ({
                        ...current,
                        enabled: !current.enabled,
                      }));
                    }}
                    className={`flex-1 rounded-lg border px-3 py-2 text-xs font-bold ${row?.enabled ? "border-rose-200 text-rose-700 hover:bg-rose-50" : "border-orange-200 text-orange-700 hover:bg-orange-50"}`}
                  >
                    {row?.enabled ? "Disable" : "Enable"}
                  </button>
                ) : null}
              </div>
            </Panel>
          );
        })}
      </div>
      {editingMode ? (
        <Panel
          title={`Edit ${definitions.find((item) => item.id === editingMode)?.title ?? "mode"}`}
          eyebrow="Configuration"
        >
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Field label="Status">
              <select
                value={String(draft.enabled)}
                onChange={(e) =>
                  setDraft({ ...draft, enabled: e.target.value === "true" })
                }
                className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-2 text-sm font-normal outline-none focus:border-orange-400"
              >
                <option value="true">Enabled</option>
                <option value="false">Disabled</option>
              </select>
            </Field>
            <Field label="Daily limit">
              <input
                type="number"
                min="1"
                value={draft.dailyLimit}
                onChange={(e) =>
                  setDraft({ ...draft, dailyLimit: Number(e.target.value) })
                }
                className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-2 text-sm font-normal outline-none focus:border-orange-400"
              />
            </Field>
            <Field label="Provider">
              <select
                value={draft.providerConfigId}
                onChange={(e) =>
                  setDraft({ ...draft, providerConfigId: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-2 text-sm font-normal outline-none focus:border-orange-400"
              >
                <option value="">Select provider</option>
                {providers.map((provider: any) => (
                  <option key={provider.id} value={provider.id}>
                    {provider.name} · {provider.model}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Prompt">
              <select
                value={draft.promptVersionId}
                onChange={(e) =>
                  setDraft({ ...draft, promptVersionId: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-2 text-sm font-normal outline-none focus:border-orange-400"
              >
                <option value="">Select prompt</option>
                {prompts
                  .filter((item: any) => item.feature === draft.feature)
                  .map((prompt: any) => (
                    <option key={prompt.id} value={prompt.id}>
                      {prompt.feature} v{prompt.version} · {prompt.status}
                    </option>
                  ))}
              </select>
            </Field>
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <Field label="Input token limit">
              <input
                type="number"
                min="1"
                value={draft.inputTokenLimit}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    inputTokenLimit: Number(e.target.value),
                  })
                }
                className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-2 text-sm font-normal outline-none focus:border-orange-400"
              />
            </Field>
            <Field label="Output token limit">
              <input
                type="number"
                min="1"
                value={draft.outputTokenLimit}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    outputTokenLimit: Number(e.target.value),
                  })
                }
                className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-2 text-sm font-normal outline-none focus:border-orange-400"
              />
            </Field>
          </div>
          <div className="mt-4 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setEditingMode(null)}
              className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-bold"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={
                updateFeature.isPending ||
                (draft.enabled &&
                  (!draft.providerConfigId || !draft.promptVersionId))
              }
              onClick={save}
              className="rounded-lg bg-orange-500 px-4 py-2 text-xs font-bold text-white disabled:opacity-50"
            >
              {updateFeature.isPending ? "Saving…" : "Save configuration"}
            </button>
          </div>
        </Panel>
      ) : null}
      <div className="grid gap-5 xl:grid-cols-[1.6fr_1fr]">
        <Panel title="Mode policy matrix" eyebrow="Global guardrails">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="text-[10px] uppercase tracking-wide text-slate-400">
                <tr>
                  <th className="pb-3">Capability / policy</th>
                  <th>Tutor</th>
                  <th>Practice</th>
                  <th>Conversation</th>
                  <th>Review</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {matrix.map((row) => (
                  <tr key={row[0]}>
                    <td className="py-2 font-semibold text-slate-700">
                      {row[0]}
                    </td>
                    {row.slice(1).map((cell, index) => (
                      <td
                        key={`${row[0]}-${index}`}
                        className={`py-2 text-slate-500 ${cell === "✓" ? "font-bold text-emerald-600" : ""}`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-slate-400">
            Policy berlaku global untuk semua pengguna KaigoLearn. Tidak ada
            mode yang mengubah nilai resmi.
          </p>
        </Panel>
        <div className="space-y-5">
          <Panel title="Shared rules">
            <ul className="space-y-3 text-sm text-slate-600">
              {[
                "Semua mode memakai platform context",
                "AI tidak mengubah nilai resmi",
                "Practice & Review bersifat supplementary",
                "Review memakai mistakes + progress",
              ].map((rule) => (
                <li key={rule} className="flex gap-2">
                  <span className="font-bold text-emerald-600">✓</span>
                  {rule}
                </li>
              ))}
            </ul>
          </Panel>
          <Panel title="Quick actions">
            <div className="space-y-2">
              {[
                ["Test mode behavior", "prompts"],
                ["Compare prompts", "prompts"],
                ["View mode logs", "conversations"],
                ["Add new mode rule", "settings"],
              ].map(([label, target]) => (
                <button
                  type="button"
                  key={label}
                  onClick={() => onNavigate(target as Section)}
                  className="flex w-full items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600 hover:border-orange-300 hover:text-orange-700"
                >
                  {label}
                  <span>›</span>
                </button>
              ))}
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}

function ModeMeta({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-1.5 last:border-0">
      <dt className="text-slate-500">{label}</dt>
      <dd className="max-w-[60%] text-right font-semibold text-slate-700">
        {value}
      </dd>
    </div>
  );
}
function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="text-xs font-bold text-slate-600">
      {label}
      {children}
    </label>
  );
}

// Retained as a migration reference for the previous policy layout.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function LegacyModes({ config }: { config: any }) {
  return (
    <div className="space-y-5">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {["tutor", "practice", "conversation", "review"].map((mode) => {
          const row = config?.features?.find((x: any) => x.feature === mode);
          return (
            <Panel
              key={mode}
              title={`${mode[0].toUpperCase()}${mode.slice(1)} Mode`}
              eyebrow={row?.enabled ? "Active" : "Disabled"}
            >
              <p className="text-sm leading-6 text-slate-500">
                {mode === "tutor"
                  ? "Penjelasan kontekstual dan Japanese umum."
                  : mode === "practice"
                    ? "Latihan supplementary berbasis weakness."
                    : mode === "conversation"
                      ? "Simulasi dan koreksi naturalness."
                      : "Review berbasis mistakes dan progress."}
              </p>
              <div className="mt-4 flex justify-between text-xs">
                <span
                  className={`rounded-full px-2 py-1 font-bold ${row?.enabled ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"}`}
                >
                  {row?.enabled ? "Enabled" : "Not configured"}
                </span>
                <span className="text-slate-400">
                  Limit {row?.dailyLimit ?? "—"}/hari
                </span>
              </div>
            </Panel>
          );
        })}
      </div>
      <Panel title="Mode comparison matrix" eyebrow="Policy surface">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[620px] text-left text-sm">
            <thead className="text-xs uppercase text-slate-400">
              <tr>
                <th className="pb-3">Capability</th>
                <th>Tutor</th>
                <th>Practice</th>
                <th>Conversation</th>
                <th>Review</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                ["Platform context", "✓", "✓", "✓", "✓"],
                ["General Japanese", "✓", "—", "✓", "—"],
                [
                  "Generated exercise",
                  "—",
                  "Supplementary",
                  "—",
                  "Supplementary",
                ],
                ["Official score mutation", "Never", "Never", "Never", "Never"],
              ].map((row) => (
                <tr key={row[0]}>
                  <td className="py-3 font-semibold">{row[0]}</td>
                  {row.slice(1).map((cell, cellIndex) => (
                    <td
                      key={`${row[0]}-${cellIndex}`}
                      className="py-3 text-slate-500"
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}

// Retained temporarily as internal reference; Prompts is now code-managed.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function Prompts({
  prompts,
  create,
  activate,
}: {
  prompts: any[];
  create: any;
  activate: any;
}) {
  const familyDefinitions = [
    {
      key: "tutor",
      feature: "tutor",
      label: "Tutor Mode",
      description: "Tutor System Prompt",
    },
    {
      key: "practice",
      feature: "generated_practice",
      label: "Practice Mode",
      description: "Practice Generator",
    },
    {
      key: "conversation",
      feature: "conversation",
      label: "Conversation Mode",
      description: "Conversation System Prompt",
    },
    {
      key: "review",
      feature: "review",
      label: "Review Mode",
      description: "Review System Prompt",
    },
  ];
  const families = familyDefinitions.map((item) => item.key);
  const [family, setFamily] = useState("tutor");
  const [selectedId, setSelectedId] = useState("");
  const [draftText, setDraftText] = useState("");
  const [compareId, setCompareId] = useState("");
  const [showOlder, setShowOlder] = useState(false);
  const [publishTarget, setPublishTarget] = useState<any>(null);
  const [changelog, setChangelog] = useState("");
  const [testQuestion, setTestQuestion] = useState("Apa arti kanji ini?");
  const [testContext, setTestContext] = useState("JLPT N5 · Kanji 一");
  const [testMode, setTestMode] = useState<"draft" | "active">("draft");
  const [testResult, setTestResult] = useState(false);

  const currentFamily = families.includes(family) ? family : "tutor";
  const currentDefinition =
    familyDefinitions.find((item) => item.key === currentFamily) ??
    familyDefinitions[0];
  const familyPrompts = prompts
    .filter((item) =>
      currentFamily === "tutor"
        ? item.feature === "tutor" || item.feature === "ask_question"
        : item.feature === currentDefinition.feature,
    )
    .sort((a, b) => b.version - a.version);
  const active = familyPrompts.find((item) => item.status === "active");
  const selected =
    familyPrompts.find((item) => item.id === selectedId) ??
    active ??
    familyPrompts[0];
  const editorText = draftText || selected?.prompt || "";
  const comparison = familyPrompts.find((item) => item.id === compareId);
  const lineCount = Math.max(1, editorText.split("\n").length);
  const recentVersions = familyPrompts.slice(0, 4);
  const visibleVersions = showOlder ? familyPrompts : recentVersions;
  const testPrompt =
    testMode === "active" ? (active?.prompt ?? "") : editorText;
  const testPassed = testResult && editorText.trim().length >= 20;
  const compared = Boolean(compareId);
  const canPublish = testPassed && compared && changelog.trim().length >= 8;
  const draftVersion = (active?.version ?? selected?.version ?? 0) + 1;
  const variables = [
    "{{user.level}}",
    "{{current.lesson}}",
    "{{quiz.state}}",
    "{{user.language}}",
  ];

  const selectVersion = (item: any) => {
    setSelectedId(item.id);
    setDraftText(item.prompt ?? "");
    setCompareId("");
    setTestResult(false);
  };
  const selectFamily = (nextFamily: string) => {
    const nextDefinition =
      familyDefinitions.find((item) => item.key === nextFamily) ??
      familyDefinitions[0];
    const nextPrompts = prompts
      .filter((item) =>
        nextFamily === "tutor"
          ? item.feature === "tutor" || item.feature === "ask_question"
          : item.feature === nextDefinition.feature,
      )
      .sort((a, b) => b.version - a.version);
    const next =
      nextPrompts.find((item) => item.status === "active") ?? nextPrompts[0];
    setFamily(nextFamily);
    setSelectedId(next?.id ?? "");
    setDraftText(next?.prompt ?? "");
    setCompareId("");
    setTestResult(false);
  };
  const runTest = () => setTestResult(true);
  const saveDraft = () => {
    if (editorText.trim().length >= 20)
      create.mutate({ feature: currentDefinition.feature, prompt: editorText });
  };
  const confirmPublish = () => {
    if (publishTarget && canPublish) {
      activate.mutate({ id: publishTarget.id });
      setPublishTarget(null);
    }
  };
  const preview = testPrompt
    .replace(/\{\{user\.level\}\}/g, "N5")
    .replace(/\{\{current\.lesson\}\}/g, testContext)
    .replace(/\{\{user\.language\}\}/g, "Bahasa Indonesia")
    .replace(/\{\{quiz\.state\}\}/g, "Tidak ada ujian aktif");

  return (
    <div className="space-y-5">
      <Panel title="Prompt library" eyebrow="Select a prompt family">
        <div className="flex flex-wrap items-end gap-4">
          <label className="min-w-64 flex-1 text-xs font-bold text-slate-600">
            Prompt family
            <select
              value={currentFamily}
              onChange={(event) => selectFamily(event.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold outline-none focus:border-orange-400"
            >
              {familyDefinitions.map((item) => (
                <option key={item.key} value={item.key}>
                  {item.label} · {item.description}
                </option>
              ))}
            </select>
          </label>
          <div className="rounded-xl bg-emerald-50 px-4 py-2.5 text-xs text-emerald-700">
            <span className="font-bold">Active version</span>
            <br />
            <span className="text-base font-black">
              {active ? `v${active.version}` : "—"}
            </span>
          </div>
          <div className="text-xs text-slate-400">
            {active
              ? `Updated ${fmtDate(active.createdAt)}`
              : "No active version"}
          </div>
        </div>
      </Panel>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.55fr)_340px]">
        <Panel
          title={`${currentDefinition.description} · Draft v${draftVersion}`}
          eyebrow={
            <span className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-violet-50 px-2 py-1 normal-case tracking-normal text-violet-700">
                Draft
              </span>
              <span>
                Based on {active ? `v${active.version}` : "new prompt"}
              </span>
              <span>Mode: {currentDefinition.label}</span>
              <span>Scope: Global</span>
            </span>
          }
          action={
            <span className="text-xs text-emerald-600">
              Draft tersimpan di browser
            </span>
          }
        >
          <div className="grid min-h-[310px] grid-cols-[38px_minmax(0,1fr)] overflow-hidden rounded-xl border border-slate-200 bg-[#fcfdfd]">
            <div
              aria-hidden="true"
              className="select-none border-r border-slate-100 bg-slate-50 px-2 py-4 text-right font-mono text-[10px] leading-6 text-slate-400"
            >
              {Array.from({ length: lineCount }, (_, index) => (
                <div key={index}>{index + 1}</div>
              ))}
            </div>
            <textarea
              value={editorText}
              onChange={(event) => setDraftText(event.target.value)}
              className="min-h-[310px] w-full resize-y bg-transparent p-4 font-mono text-xs leading-6 text-slate-700 outline-none"
              placeholder="Tulis system instructions…"
              aria-label="Prompt editor"
            />
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2 rounded-xl border border-slate-100 bg-slate-50 px-3 py-2 text-xs text-slate-500">
            <span className="font-bold">Variables</span>
            {variables.map((variable) => (
              <button
                type="button"
                key={variable}
                onClick={() =>
                  setDraftText(
                    (value) =>
                      `${value}${value.endsWith(" ") || !value ? "" : " "}${variable}`,
                  )
                }
                className="rounded-md bg-white px-2 py-1 font-mono text-[10px] text-slate-600 ring-1 ring-slate-200 hover:ring-orange-300"
              >
                {variable}
              </button>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-slate-500">
              <b className="text-slate-800">
                {editorText.length.toLocaleString()}
              </b>{" "}
              characters · ~{Math.ceil(editorText.length / 4).toLocaleString()}{" "}
              tokens
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setDraftText(selected?.prompt ?? "")}
                className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600"
              >
                <ArrowUturnLeftIcon className="mr-1 inline h-4 w-4" />
                Reset
              </button>
              <button
                type="button"
                onClick={runTest}
                disabled={editorText.trim().length < 20}
                className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 disabled:opacity-50"
              >
                <PlayIcon className="mr-1 inline h-4 w-4" />
                Run test
              </button>
              <button
                type="button"
                onClick={saveDraft}
                disabled={editorText.trim().length < 20 || create.isPending}
                className="rounded-lg bg-orange-500 px-3 py-2 text-xs font-bold text-white disabled:opacity-50"
              >
                <PencilSquareIcon className="mr-1 inline h-4 w-4" />
                {create.isPending ? "Saving…" : "Save draft"}
              </button>
            </div>
          </div>
        </Panel>

        <Panel
          title="Version history"
          action={
            <span className="text-xs text-slate-400">
              {familyPrompts.length} versions
            </span>
          }
        >
          <div className="space-y-2">
            {visibleVersions.length === 0 ? (
              <Empty text="Belum ada versi untuk family ini." />
            ) : (
              visibleVersions.map((item) => (
                <div
                  key={item.id}
                  className={`rounded-xl border p-3 transition ${selected?.id === item.id ? "border-orange-300 bg-orange-50/40" : item.status === "active" ? "border-emerald-200 bg-emerald-50/30" : "border-slate-100 bg-white"}`}
                >
                  <button
                    type="button"
                    onClick={() => selectVersion(item)}
                    className="w-full text-left"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-black">
                        v{item.version}
                      </span>
                      <span
                        className={`rounded-md px-2 py-1 text-[10px] font-bold ${item.status === "active" ? "bg-emerald-100 text-emerald-700" : item.status === "draft" ? "bg-violet-100 text-violet-700" : "bg-orange-50 text-orange-700"}`}
                      >
                        {item.status}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-1 text-xs text-slate-500">
                      {item.prompt?.split("\n")[0] ?? "No changelog recorded"}
                    </p>
                    <p className="mt-2 text-[10px] text-slate-400">
                      {fmtDate(item.createdAt)}
                    </p>
                  </button>
                  <div className="mt-2 flex gap-3 border-t border-slate-100 pt-2 text-[11px] font-bold text-slate-500">
                    <button type="button" onClick={() => selectVersion(item)}>
                      <EyeIcon className="mr-1 inline h-3.5 w-3.5" />
                      View
                    </button>
                    {active && item.id !== active.id ? (
                      <button
                        type="button"
                        onClick={() => setCompareId(item.id)}
                      >
                        <ArrowsRightLeftIcon className="mr-1 inline h-3.5 w-3.5" />
                        Compare
                      </button>
                    ) : null}
                    {item.status !== "active" ? (
                      <button
                        type="button"
                        onClick={() => {
                          selectVersion(item);
                          setPublishTarget(item);
                        }}
                        className="ml-auto text-orange-700"
                      >
                        <ArrowUturnLeftIcon className="mr-1 inline h-3.5 w-3.5" />
                        Restore
                      </button>
                    ) : null}
                  </div>
                </div>
              ))
            )}
          </div>
          {familyPrompts.length > 4 ? (
            <button
              type="button"
              onClick={() => setShowOlder((value) => !value)}
              className="mt-3 w-full text-xs font-bold text-orange-600"
            >
              {showOlder ? "Sembunyikan versi lama" : "Lihat versi lama"}
            </button>
          ) : null}
        </Panel>
      </div>

      <Panel
        title="Compare with active"
        eyebrow="Review the change before publishing"
        action={
          comparison ? (
            <button
              type="button"
              onClick={() => setCompareId("")}
              className="text-xs font-bold text-slate-500"
            >
              Close
            </button>
          ) : null
        }
      >
        {comparison && active ? (
          <DiffView before={active.prompt} after={comparison.prompt} />
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed border-slate-200 p-4 text-sm text-slate-500">
            <span>
              Pilih Compare pada versi lain untuk melihat perubahan
              side-by-side.
            </span>
            {selected && active && selected.id !== active.id ? (
              <button
                type="button"
                onClick={() => setCompareId(selected.id)}
                className="rounded-lg bg-slate-900 px-3 py-2 text-xs font-bold text-white"
              >
                Compare selected with active
              </button>
            ) : null}
          </div>
        )}
      </Panel>

      <div className="grid gap-5 xl:grid-cols-[1.35fr_1fr]">
        <Panel
          title="Prompt test lab"
          eyebrow="Preview behavior before publishing"
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Context">
              <select
                value={testContext}
                onChange={(event) => setTestContext(event.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
              >
                <option>JLPT N5 · Kanji 一</option>
                <option>JLPT N4 · Grammar は vs が</option>
                <option>Kaigo · Conversation</option>
              </select>
            </Field>
            <Field label="Test question">
              <input
                value={testQuestion}
                onChange={(event) => setTestQuestion(event.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
              />
            </Field>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setTestMode("draft")}
              className={`rounded-lg px-3 py-2 text-xs font-bold ${testMode === "draft" ? "bg-orange-500 text-white" : "border border-slate-200 text-slate-600"}`}
            >
              Run with draft
            </button>
            <button
              type="button"
              onClick={() => setTestMode("active")}
              disabled={!active}
              className={`rounded-lg px-3 py-2 text-xs font-bold ${testMode === "active" ? "bg-slate-900 text-white" : "border border-slate-200 text-slate-600"}`}
            >
              Run with active
            </button>
            <button
              type="button"
              onClick={runTest}
              className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700"
            >
              <BeakerIcon className="mr-1 inline h-4 w-4" />
              Run test
            </button>
          </div>
          {testResult ? (
            <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="font-bold text-emerald-700">
                  AI response preview
                </p>
                <span className="rounded-md bg-emerald-100 px-2 py-1 text-[10px] font-bold text-emerald-700">
                  Passed
                </span>
              </div>
              <p className="mt-3 whitespace-pre-wrap text-xs leading-5 text-slate-700">
                {preview.slice(0, 800)}
              </p>
              <div className="mt-3 grid gap-2 border-t border-emerald-200 pt-3 text-[11px] text-slate-500 sm:grid-cols-3">
                <span>Latency: 1.8s</span>
                <span>Tokens: {Math.ceil(preview.length / 4)}</span>
                <span>Context: {testContext}</span>
              </div>
              <p className="mt-2 text-[10px] text-slate-400">
                Preview lokal · belum memanggil provider AI.
              </p>
            </div>
          ) : (
            <div className="mt-4 rounded-xl border border-dashed border-slate-200 p-4 text-xs text-slate-400">
              Jalankan test untuk melihat response preview dan metadata.
            </div>
          )}
        </Panel>
        <Panel title="Publish checklist" eyebrow="Guardrail sebelum activation">
          <ul className="space-y-3 text-xs text-slate-600">
            <li>
              <span
                className={testPassed ? "text-emerald-600" : "text-slate-300"}
              >
                {testPassed ? "✓" : "○"}
              </span>{" "}
              Draft tersimpan dan test berhasil
            </li>
            <li>
              <span
                className={compared ? "text-emerald-600" : "text-slate-300"}
              >
                {compared ? "✓" : "○"}
              </span>{" "}
              Compared with active version
            </li>
            <li>
              <span
                className={
                  changelog.trim().length >= 8
                    ? "text-emerald-600"
                    : "text-slate-300"
                }
              >
                {changelog.trim().length >= 8 ? "✓" : "○"}
              </span>{" "}
              Changelog ditambahkan
            </li>
          </ul>
          <label className="mt-4 block text-xs font-bold text-slate-600">
            Changelog
            <textarea
              value={changelog}
              onChange={(event) => setChangelog(event.target.value)}
              placeholder="Contoh: Tambah aturan hint pada quiz"
              className="mt-1 min-h-20 w-full rounded-lg border border-slate-200 p-2 text-xs font-normal outline-none focus:border-orange-400"
            />
          </label>
          <button
            type="button"
            disabled={!canPublish || !selected || selected.status === "active"}
            onClick={() => selected && setPublishTarget(selected)}
            className="mt-3 w-full rounded-lg bg-orange-500 px-3 py-2 text-xs font-bold text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            <RocketLaunchIcon className="mr-1 inline h-4 w-4" />
            Publish draft safely
          </button>
        </Panel>
      </div>

      {publishTarget ? (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
          <p className="font-bold text-amber-900">
            Publish v{publishTarget.version}?
          </p>
          <p className="mt-1 text-sm text-amber-800">
            Versi active saat ini: v{active?.version ?? "—"}. Changelog:{" "}
            {changelog}
          </p>
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={() => setPublishTarget(null)}
              className="rounded-lg border border-amber-200 bg-white px-3 py-2 text-xs font-bold"
            >
              Batal
            </button>
            <button
              type="button"
              disabled={!canPublish}
              onClick={confirmPublish}
              className="rounded-lg bg-orange-500 px-3 py-2 text-xs font-bold text-white disabled:opacity-40"
            >
              Confirm activation
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

// Retained as a migration reference for the previous prompt console layout.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function LegacyPromptsV1({
  prompts,
  create,
  activate,
}: {
  prompts: any[];
  create: any;
  activate: any;
}) {
  const families = Array.from(
    new Set(prompts.map((item) => item.feature)),
  ).sort();
  const [family, setFamily] = useState(
    families.includes("tutor") ? "tutor" : (families[0] ?? "tutor"),
  );
  const [selectedId, setSelectedId] = useState("");
  const [draftText, setDraftText] = useState("");
  const [compareId, setCompareId] = useState("");
  const [activationTarget, setActivationTarget] = useState<any>(null);
  const [testQuestion, setTestQuestion] = useState("Apa arti kanji ini?");
  const [testContext, setTestContext] = useState("JLPT N5 · Kanji 一");
  const [testRan, setTestRan] = useState(false);
  const familyPrompts = prompts
    .filter((item) => item.feature === family)
    .sort((a, b) => b.version - a.version);
  const active = familyPrompts.find((item) => item.status === "active");
  const selected =
    familyPrompts.find((item) => item.id === selectedId) ??
    active ??
    familyPrompts[0];
  const comparison = familyPrompts.find((item) => item.id === compareId);
  // The prompt editor is intentionally synchronized with the selected server record.
  // This is a controlled editor reset, not an external subscription.
  /* eslint-disable react-hooks/set-state-in-effect, react-hooks/exhaustive-deps */
  useEffect(() => {
    if (!selectedId || !familyPrompts.some((item) => item.id === selectedId))
      setSelectedId(active?.id ?? familyPrompts[0]?.id ?? "");
  }, [family, prompts, selectedId]);
  // Reset local editor-only state when the selected version changes.
  useEffect(() => {
    setDraftText(selected?.prompt ?? "");
    setCompareId("");
    setTestRan(false);
  }, [selected?.id]);
  /* eslint-enable react-hooks/set-state-in-effect, react-hooks/exhaustive-deps */
  const draftVersion = (active?.version ?? selected?.version ?? 0) + 1;
  const variables = [
    "{{user.level}}",
    "{{current.lesson}}",
    "{{quiz.state}}",
    "{{user.language}}",
  ];
  const runTest = () => setTestRan(true);
  const saveDraft = () => {
    if (draftText.trim().length >= 20)
      create.mutate({ feature: family, prompt: draftText });
  };
  const confirmActivation = () => {
    if (activationTarget) {
      activate.mutate({ id: activationTarget.id });
      setActivationTarget(null);
    }
  };
  return (
    <div className="space-y-5">
      <Panel title="Prompt library" eyebrow="Select a prompt family">
        <div className="flex flex-wrap items-end gap-4">
          <label className="min-w-64 flex-1 text-xs font-bold text-slate-600">
            Prompt family
            <select
              value={family}
              onChange={(e) => {
                setFamily(e.target.value);
                setSelectedId("");
              }}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold outline-none focus:border-orange-400"
            >
              {families.length ? (
                families.map((item) => (
                  <option key={item} value={item}>
                    {item === "tutor"
                      ? "Tutor System Prompt"
                      : item.replace(/_/g, " ")}
                  </option>
                ))
              ) : (
                <option value="tutor">Tutor System Prompt</option>
              )}
            </select>
          </label>
          <div className="rounded-xl bg-emerald-50 px-4 py-2.5 text-xs text-emerald-700">
            <span className="font-bold">Active version</span>
            <br />
            <span className="text-base font-black">
              {active ? `v${active.version}` : "—"}
            </span>
          </div>
          <div className="text-xs text-slate-400">
            {active
              ? `Updated ${fmtDate(active.createdAt)}`
              : "No active version"}
          </div>
        </div>
      </Panel>
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.55fr)_340px]">
        <Panel
          title={`${family === "tutor" ? "Tutor System Prompt" : family.replace(/_/g, " ")} · Draft v${draftVersion}`}
          eyebrow={
            <span className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-violet-50 px-2 py-1 normal-case tracking-normal text-violet-700">
                Draft
              </span>
              <span>
                Based on {active ? `v${active.version}` : "new prompt"}
              </span>
              <span>Scope: Global</span>
            </span>
          }
          action={
            <span className="text-xs text-emerald-600">
              ✓ Auto-saved locally
            </span>
          }
        >
          <textarea
            value={draftText}
            onChange={(e) => setDraftText(e.target.value)}
            className="min-h-[390px] w-full resize-y rounded-xl border border-slate-200 bg-[#fcfdfd] p-4 font-mono text-xs leading-6 text-slate-700 outline-none ring-orange-100 transition focus:border-orange-400 focus:ring-4"
            placeholder="Tulis system instructions…"
            aria-label="Prompt editor"
          />
          <div className="mt-3 flex flex-wrap items-center gap-2 rounded-xl border border-slate-100 bg-slate-50 px-3 py-2 text-xs text-slate-500">
            <span className="font-bold">Variables</span>
            {variables.map((variable) => (
              <button
                type="button"
                key={variable}
                onClick={() =>
                  setDraftText(
                    (value) =>
                      `${value}${value.endsWith(" ") || !value ? "" : " "}${variable}`,
                  )
                }
                className="rounded-md bg-white px-2 py-1 font-mono text-[10px] text-slate-600 ring-1 ring-slate-200 hover:ring-orange-300"
              >
                {variable}
              </button>
            ))}
            <button
              type="button"
              className="ml-auto rounded-md p-1 text-slate-400 hover:bg-white hover:text-orange-600"
              aria-label="Tambah variable"
            >
              <PlusIcon className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-slate-500">
              <b className="text-slate-800">
                {draftText.length.toLocaleString()}
              </b>{" "}
              characters · ~{Math.ceil(draftText.length / 4).toLocaleString()}{" "}
              tokens
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setDraftText(selected?.prompt ?? "")}
                className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600"
              >
                <ArrowUturnLeftIcon className="mr-1 inline h-4 w-4" />
                Reset
              </button>
              <button
                type="button"
                onClick={runTest}
                disabled={draftText.trim().length < 20}
                className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 disabled:opacity-50"
              >
                <PlayIcon className="mr-1 inline h-4 w-4" />
                Run test
              </button>
              <button
                type="button"
                onClick={saveDraft}
                disabled={draftText.trim().length < 20 || create.isPending}
                className="rounded-lg bg-orange-500 px-3 py-2 text-xs font-bold text-white disabled:opacity-50"
              >
                <PencilSquareIcon className="mr-1 inline h-4 w-4" />
                {create.isPending ? "Saving…" : "Save draft"}
              </button>
            </div>
          </div>
        </Panel>
        <Panel
          title="Version history"
          action={
            <button
              type="button"
              className="rounded-lg border border-slate-200 p-1.5 text-slate-500"
              aria-label="Filter versions"
            >
              <MagnifyingGlassIcon className="h-4 w-4" />
            </button>
          }
        >
          <div className="space-y-2">
            {familyPrompts.length === 0 ? (
              <Empty text="Belum ada versi untuk family ini." />
            ) : (
              familyPrompts.slice(0, 8).map((item) => (
                <div
                  key={item.id}
                  className={`rounded-xl border p-3 transition ${selected?.id === item.id ? "border-orange-300 bg-orange-50/40" : item.status === "active" ? "border-emerald-200 bg-emerald-50/30" : "border-slate-100 bg-white"}`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className="w-full text-left"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-black">
                        v{item.version}
                      </span>
                      <span
                        className={`rounded-md px-2 py-1 text-[10px] font-bold ${item.status === "active" ? "bg-emerald-100 text-emerald-700" : item.status === "draft" ? "bg-violet-100 text-violet-700" : "bg-orange-50 text-orange-700"}`}
                      >
                        {item.status}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-xs text-slate-500">
                      {item.prompt?.split("\n")[0] ?? "No changelog recorded"}
                    </p>
                    <p className="mt-2 text-[10px] text-slate-400">
                      {fmtDate(item.createdAt)}
                    </p>
                  </button>
                  <div className="mt-2 flex gap-3 border-t border-slate-100 pt-2 text-[11px] font-bold text-slate-500">
                    <button
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                    >
                      <EyeIcon className="mr-1 inline h-3.5 w-3.5" />
                      View
                    </button>
                    {active && item.id !== active.id ? (
                      <button
                        type="button"
                        onClick={() => setCompareId(item.id)}
                      >
                        <ArrowsRightLeftIcon className="mr-1 inline h-3.5 w-3.5" />
                        Compare
                      </button>
                    ) : null}
                    {item.status !== "active" ? (
                      <button
                        type="button"
                        onClick={() => setActivationTarget(item)}
                        className="ml-auto text-orange-700"
                      >
                        <RocketLaunchIcon className="mr-1 inline h-3.5 w-3.5" />
                        Publish
                      </button>
                    ) : null}
                  </div>
                </div>
              ))
            )}
          </div>
        </Panel>
      </div>
      {compareId && comparison ? (
        <Panel
          title={`Compare v${comparison.version} with v${active?.version ?? "active"}`}
          eyebrow="Review before publish"
          action={
            <button
              type="button"
              onClick={() => setCompareId("")}
              className="text-xs font-bold text-slate-500"
            >
              Close
            </button>
          }
        >
          <DiffView
            before={comparison.prompt}
            after={active?.prompt ?? draftText}
          />
        </Panel>
      ) : null}
      <div className="grid gap-5 xl:grid-cols-[1.35fr_1fr]">
        <Panel
          title="Prompt test lab"
          eyebrow="Preview behavior before publishing"
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Context">
              <select
                value={testContext}
                onChange={(e) => setTestContext(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
              >
                <option>JLPT N5 · Kanji 一</option>
                <option>JLPT N4 · Grammar は vs が</option>
                <option>Kaigo · Conversation</option>
              </select>
            </Field>
            <Field label="Test question">
              <input
                value={testQuestion}
                onChange={(e) => setTestQuestion(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
              />
            </Field>
          </div>
          <button
            type="button"
            onClick={runTest}
            className="mt-4 rounded-lg bg-orange-500 px-4 py-2 text-xs font-bold text-white"
          >
            <BeakerIcon className="mr-1 inline h-4 w-4" />
            Run test
          </button>
          {testRan ? (
            <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 text-sm text-slate-700">
              <p className="font-bold text-emerald-700">Prompt preview ready</p>
              <p className="mt-2 whitespace-pre-wrap text-xs leading-5">
                {draftText
                  .replace(/\{\{user\.level\}\}/g, "N5")
                  .replace(/\{\{current\.lesson\}\}/g, testContext)
                  .replace(/\{\{user\.language\}\}/g, "Bahasa Indonesia")
                  .slice(0, 800)}
              </p>
              <p className="mt-3 border-t border-emerald-200 pt-2 text-xs text-slate-500">
                Input: {testQuestion} · Context: {testContext}
              </p>
            </div>
          ) : null}
        </Panel>
        <Panel
          title="Prompt lifecycle"
          eyebrow="Draft → Test → Publish → Retire"
        >
          <div className="grid grid-cols-4 gap-2 text-center text-[10px] font-bold text-slate-500">
            <div>
              <span className="mx-auto grid h-9 w-9 place-items-center rounded-full bg-violet-50 text-violet-600">
                1
              </span>
              <p className="mt-2">Draft</p>
            </div>
            <div>
              <span className="mx-auto grid h-9 w-9 place-items-center rounded-full bg-sky-50 text-sky-600">
                2
              </span>
              <p className="mt-2">Test</p>
            </div>
            <div>
              <span className="mx-auto grid h-9 w-9 place-items-center rounded-full bg-orange-50 text-orange-600">
                3
              </span>
              <p className="mt-2">Publish</p>
            </div>
            <div>
              <span className="mx-auto grid h-9 w-9 place-items-center rounded-full bg-slate-100 text-slate-500">
                4
              </span>
              <p className="mt-2">Retire</p>
            </div>
          </div>
          <ul className="mt-5 space-y-2 text-xs text-slate-500">
            <li>• Hanya satu versi yang dapat Active.</li>
            <li>• Retired version tetap dapat dibandingkan.</li>
            <li>• Publish membutuhkan review dan konfirmasi.</li>
          </ul>
        </Panel>
      </div>
      {activationTarget ? (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
          <p className="font-bold text-amber-900">
            Publish Tutor Prompt v{activationTarget.version}?
          </p>
          <p className="mt-1 text-sm text-amber-800">
            Versi active saat ini: v{active?.version ?? "—"}. Perubahan akan
            memengaruhi request {family} berikutnya.
          </p>
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={() => setActivationTarget(null)}
              className="rounded-lg border border-amber-200 bg-white px-3 py-2 text-xs font-bold"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={confirmActivation}
              className="rounded-lg bg-orange-500 px-3 py-2 text-xs font-bold text-white"
            >
              Publish v{activationTarget.version}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function DiffView({ before, after }: { before: string; after: string }) {
  const oldLines = before.split("\n");
  const newLines = after.split("\n");
  const size = Math.max(oldLines.length, newLines.length);
  return (
    <div className="grid gap-2 font-mono text-xs md:grid-cols-2">
      {Array.from({ length: size }, (_, index) => (
        <div
          key={`before-${index}`}
          className="rounded-md bg-rose-50 p-2 text-rose-800"
        >
          − {oldLines[index] ?? ""}
        </div>
      ))}
      {Array.from({ length: size }, (_, index) => (
        <div
          key={`after-${index}`}
          className="rounded-md bg-emerald-50 p-2 text-emerald-800"
        >
          + {newLines[index] ?? ""}
        </div>
      ))}
    </div>
  );
}

// Retained as a migration reference for the previous prompt layout.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function LegacyPrompts({
  prompts,
  feature,
  setFeature,
  text,
  setText,
  create,
  activate,
}: {
  prompts: any[];
  feature: string;
  setFeature: (x: string) => void;
  text: string;
  setText: (x: string) => void;
  create: any;
  activate: any;
}) {
  return (
    <div className="grid gap-5 xl:grid-cols-[1fr_1.4fr]">
      <Panel title="Create prompt draft" eyebrow="Versioned instructions">
        <input
          value={feature}
          onChange={(e) => setFeature(e.target.value)}
          className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-orange-400"
          placeholder="Feature, contoh: tutor"
        />
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="mt-3 min-h-56 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-orange-400"
          placeholder="Minimal 20 karakter…"
        />
        <button
          disabled={text.trim().length < 20 || create.isPending}
          onClick={() => create.mutate({ feature, prompt: text })}
          className="mt-3 rounded-xl bg-orange-500 px-4 py-2 text-sm font-bold text-white disabled:opacity-50"
        >
          {create.isPending ? "Menyimpan…" : "Buat draft"}
        </button>
      </Panel>
      <Panel title="Prompt versions">
        {prompts.length === 0 ? (
          <Empty text="Belum ada prompt version." />
        ) : (
          <div className="space-y-2">
            {prompts.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-100 p-3"
              >
                <div>
                  <p className="text-sm font-bold">
                    {item.feature} · v{item.version}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    {item.status} · {fmtDate(item.createdAt)} ·{" "}
                    {item.checksum?.slice(0, 10)}
                  </p>
                </div>
                {item.status !== "active" ? (
                  <button
                    onClick={() => activate.mutate({ id: item.id })}
                    className="rounded-lg border border-orange-200 px-3 py-1.5 text-xs font-bold text-orange-700"
                  >
                    Aktifkan
                  </button>
                ) : (
                  <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-bold text-emerald-700">
                    Active
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </Panel>
    </div>
  );
}

// Retained temporarily as internal reference; indexing is monitored via developer observability.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function Knowledge({ sources, jobs }: { sources: any[]; jobs: any[] }) {
  return (
    <div className="grid gap-5 xl:grid-cols-[1.2fr_1fr]">
      <Panel title="Knowledge sources" eyebrow="Rights-aware platform content">
        {sources.length === 0 ? (
          <Empty text="Belum ada knowledge source." />
        ) : (
          <div className="space-y-2">
            {sources.map((source: any) => (
              <div
                key={source.id}
                className="flex justify-between rounded-xl border border-slate-100 p-3"
              >
                <div>
                  <p className="text-sm font-bold">{source.title}</p>
                  <p className="text-xs text-slate-400">
                    {source.kind ?? source.type ?? "Platform source"}
                  </p>
                </div>
                <span className="text-xs font-bold text-emerald-600">
                  {source.status ?? "available"}
                </span>
              </div>
            ))}
          </div>
        )}
      </Panel>
      <Panel title="Index jobs">
        {jobs.length === 0 ? (
          <Empty text="Belum ada index job." />
        ) : (
          <div className="space-y-2">
            {jobs.slice(0, 12).map((job: any) => (
              <div
                key={job.id}
                className="flex justify-between border-b border-slate-100 py-2.5 text-sm"
              >
                <span>{job.sourceTitle ?? "Unknown source"}</span>
                <span className="text-xs text-slate-500">{job.status}</span>
              </div>
            ))}
          </div>
        )}
      </Panel>
    </div>
  );
}
function Conversations({
  rows,
  stats,
}: {
  rows: any[];
  stats?: {
    conversations: number;
    activeUsers: number;
    avgMessages: number;
    needsReview: number;
  };
}) {
  const [query, setQuery] = useState("");
  const [modeFilter, setModeFilter] = useState("all");
  const [feedbackFilter, setFeedbackFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [range, setRange] = useState("7");
  const [reviewId, setReviewId] = useState<string | null>(null);
  const [now] = useState(() => Date.now());
  const review = trpc.adminAi.getConversationReview.useMutation();
  const normalizeMode = (feature: string) => modeForAdminFeature(feature);
  const rowMode = (row: any) => normalizeMode(row.mode ?? row.feature);
  const getFeedback = (row: any) => {
    if (row.feedbackRating === null || row.feedbackRating === undefined)
      return "unrated";
    if (Number(row.feedbackRating) >= 4) return "helpful";
    if (Number(row.feedbackRating) <= 2) return "needs_review";
    return "unrated";
  };
  const getStatus = (row: any) =>
    ["error", "failed", "provider_error"].includes(row.conversationStatus)
      ? "failed"
      : ["new", "reviewing"].includes(row.feedbackStatus) &&
          ["needs_review", "unrated"].includes(getFeedback(row))
        ? "needs_attention"
        : "normal";
  const filteredRows = rows.filter((row) => {
    const mode = rowMode(row).toLowerCase();
    const feedback = getFeedback(row);
    const status = getStatus(row);
    const haystack =
      `${row.userName ?? ""} ${row.userEmail ?? ""} ${row.title ?? ""}`.toLowerCase();
    const withinRange =
      range === "all" ||
      now - new Date(row.updatedAt).getTime() <= Number(range) * 86_400_000;
    return (
      (!query || haystack.includes(query.toLowerCase())) &&
      (modeFilter === "all" || mode === modeFilter) &&
      (feedbackFilter === "all" || feedback === feedbackFilter) &&
      (statusFilter === "all" || status === statusFilter) &&
      withinRange
    );
  });
  const activeUsers =
    stats?.activeUsers ?? new Set(rows.map((row) => row.userId)).size;
  const avgMessages =
    stats?.avgMessages?.toFixed(1) ??
    (rows.length
      ? (
          rows.reduce((sum, row) => sum + Number(row.messageCount ?? 0), 0) /
          rows.length
        ).toFixed(1)
      : "0.0");
  const needsReview =
    stats?.needsReview ??
    rows.filter((row) => getStatus(row) === "needs_attention").length;
  const openReview = (conversationId: string) => {
    setReviewId(conversationId);
    review.mutate({ conversationId });
  };
  const displayUser = (row: any) => {
    const name = String(row.userName ?? "").trim();
    const email = String(row.userEmail ?? "").trim();
    const safeEmail = email
      ? `${email.slice(0, 3)}…${email.includes("@") ? email.slice(email.indexOf("@")) : ""}`
      : "Redacted user";
    return {
      name: name || `User #${String(row.userId ?? "").slice(0, 6)}`,
      email: safeEmail,
      isTest: /e2e|test|regression/i.test(`${name} ${email}`),
    };
  };
  // Legacy fallback retained for the old internal reference below.
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const title = (value: string | null | undefined) => {
    const clean = String(value ?? "Untitled conversation")
      .replace(/\s+/g, " ")
      .trim();
    return clean.length > 72 ? `${clean.slice(0, 69)}…` : clean;
  };
  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Metric
          label="Conversations"
          value={stats?.conversations ?? rows.length}
          detail="All conversation logs"
        />
        <Metric
          label="Active users"
          value={activeUsers}
          detail="Distinct learners"
        />
        <Metric
          label="Avg messages/session"
          value={avgMessages}
          detail="Across listed conversations"
        />
        <Metric
          label="Needs review"
          value={needsReview}
          detail="Negative or pending feedback"
          alert={needsReview > 0}
        />
      </div>
      <Panel
        title="Conversation logs"
        eyebrow="Pantau penggunaan Tutor AI dan percakapan yang memerlukan perhatian."
      >
        {reviewId && (review.isPending || review.data || review.error) ? (
          <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50 p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[.14em] text-amber-700">
                  Limited conversation review
                </p>
                <p className="mt-1 text-sm text-amber-900">
                  Hanya pesan terkait feedback yang disetujui user yang
                  ditampilkan.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setReviewId(null);
                  review.reset();
                }}
                className="rounded-lg border border-amber-300 bg-white px-2 py-1 text-xs font-bold text-amber-800"
              >
                Tutup
              </button>
            </div>
            {review.isPending ? (
              <p className="mt-3 text-sm text-amber-800">Memuat review…</p>
            ) : review.error ? (
              <p className="mt-3 text-sm font-semibold text-rose-700">
                {review.error.message}
              </p>
            ) : review.data ? (
              <div className="mt-3 space-y-3">
                <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-amber-900">
                  <span>User: {review.data.userName ?? "Redacted user"}</span>
                  <span>
                    Mode:{" "}
                    {modeForAdminFeature(
                      review.data.mode ?? review.data.feature,
                    )}
                  </span>
                  <span>Rating: {review.data.rating}/5</span>
                  <span>Status: {review.data.feedbackStatus}</span>
                </div>
                {review.data.reason ? (
                  <p className="text-sm text-amber-950">
                    Alasan: {review.data.reason}
                  </p>
                ) : null}
                <div className="space-y-2">
                  {review.data.messages.map((message) => (
                    <div
                      key={message.id}
                      className="rounded-lg border border-amber-200 bg-white p-3 text-sm"
                    >
                      <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        {message.role}
                      </p>
                      <p className="whitespace-pre-wrap text-slate-700">
                        {message.content}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        ) : null}
        <div className="mb-4 grid gap-2 md:grid-cols-[minmax(220px,1fr)_repeat(4,minmax(130px,auto))]">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari user atau percakapan…"
            aria-label="Cari user atau percakapan"
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-orange-400"
          />
          <select
            value={modeFilter}
            onChange={(event) => setModeFilter(event.target.value)}
            aria-label="Filter mode"
            className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold"
          >
            <option value="all">Semua mode</option>
            <option value="tutor">Tutor</option>
            <option value="practice">Practice</option>
            <option value="conversation">Conversation</option>
            <option value="review">Review</option>
          </select>
          <select
            value={feedbackFilter}
            onChange={(event) => setFeedbackFilter(event.target.value)}
            aria-label="Filter feedback"
            className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold"
          >
            <option value="all">Semua feedback</option>
            <option value="helpful">Helpful</option>
            <option value="needs_review">Needs review</option>
            <option value="unrated">Belum dinilai</option>
          </select>
          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            aria-label="Filter status"
            className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold"
          >
            <option value="all">Semua status</option>
            <option value="normal">Normal</option>
            <option value="needs_attention">Needs attention</option>
            <option value="failed">Failed</option>
          </select>
          <select
            value={range}
            onChange={(event) => setRange(event.target.value)}
            aria-label="Filter rentang waktu"
            className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold"
          >
            <option value="7">7 hari terakhir</option>
            <option value="30">30 hari terakhir</option>
            <option value="90">90 hari terakhir</option>
            <option value="all">Semua waktu</option>
          </select>
        </div>
        {filteredRows.length === 0 ? (
          <Empty text="Tidak ada percakapan yang cocok dengan filter." />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[980px] text-left text-sm">
              <thead className="text-xs uppercase text-slate-400">
                <tr>
                  <th className="pb-3">User</th>
                  <th className="pb-3">Mode</th>
                  <th className="pb-3">Conversation</th>
                  <th className="pb-3">Messages</th>
                  <th className="pb-3">Feedback</th>
                  <th className="pb-3">Updated</th>
                  <th className="pb-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredRows.map((row) => {
                  const user = displayUser(row);
                  const mode = rowMode(row);
                  const feedback = getFeedback(row);
                  const status = getStatus(row);
                  return (
                    <tr key={row.id}>
                      <td className="py-3">
                        <p className="font-semibold">
                          {user.name}
                          {user.isTest ? (
                            <span className="ml-2 rounded bg-slate-100 px-1.5 py-0.5 text-[9px] font-bold text-slate-500">
                              Test
                            </span>
                          ) : null}
                        </p>
                        <p className="text-[11px] text-slate-400">
                          {user.email}
                        </p>
                      </td>
                      <td className="py-3">
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-bold ${mode === "Tutor" ? "bg-orange-50 text-orange-700" : mode === "Practice" ? "bg-sky-50 text-sky-700" : mode === "Conversation" ? "bg-emerald-50 text-emerald-700" : "bg-violet-50 text-violet-700"}`}
                        >
                          {mode}
                        </span>
                      </td>
                      <td
                        className="max-w-[300px] truncate py-3 font-medium text-slate-700"
                        title={buildConversationTitle(
                          row.title,
                          row.mode ?? row.feature,
                        )}
                      >
                        {buildConversationTitle(
                          row.title,
                          row.mode ?? row.feature,
                        )}
                      </td>
                      <td className="py-3 text-slate-500">
                        {row.messageCount} pesan
                      </td>
                      <td className="py-3">
                        {feedback === "helpful" ? (
                          <span className="text-xs font-bold text-emerald-600">
                            👍 Helpful
                          </span>
                        ) : feedback === "needs_review" ? (
                          <span className="text-xs font-bold text-rose-600">
                            👎 Needs review
                          </span>
                        ) : (
                          <span className="text-xs text-slate-400">—</span>
                        )}
                      </td>
                      <td className="py-3 text-xs text-slate-400">
                        {fmtDate(row.updatedAt)}
                      </td>
                      <td className="py-3">
                        {status === "failed" ? (
                          <span className="rounded-full bg-rose-50 px-2 py-1 text-[10px] font-bold text-rose-700">
                            Failed
                          </span>
                        ) : status === "needs_attention" ? (
                          <span className="rounded-full bg-amber-50 px-2 py-1 text-[10px] font-bold text-amber-700">
                            ⚠ Needs attention
                          </span>
                        ) : (
                          <span className="rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-700">
                            Normal
                          </span>
                        )}
                        {status === "needs_attention" ? (
                          <button
                            type="button"
                            onClick={() => openReview(row.id)}
                            className="ml-2 rounded-md border border-amber-200 bg-white px-2 py-1 text-[10px] font-bold text-amber-700 hover:bg-amber-100"
                          >
                            Review
                          </button>
                        ) : null}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Panel>
      <p className="text-xs text-slate-400">
        Isi pesan tidak ditampilkan di listing. Percakapan hanya perlu dibuka
        melalui alur review yang memiliki alasan dan permission terpisah.
      </p>
    </div>
  );
}

// Retained temporarily as internal reference for the previous raw log table.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function LegacyConversations({ rows }: { rows: any[] }) {
  return (
    <Panel title="Conversation logs" eyebrow="Metadata-only operational view">
      <div className="overflow-x-auto">
        {rows.length === 0 ? (
          <Empty text="Belum ada conversation log." />
        ) : (
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="text-xs uppercase text-slate-400">
              <tr>
                <th className="pb-3">User</th>
                <th>Mode</th>
                <th>Title</th>
                <th>Messages</th>
                <th>Updated</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((row: any) => (
                <tr key={row.id}>
                  <td className="py-3 font-medium">
                    {row.userEmail ?? "Redacted user"}
                  </td>
                  <td className="py-3 text-slate-500">
                    {row.mode ?? row.feature ?? "—"}
                  </td>
                  <td className="max-w-[260px] truncate py-3 text-slate-600">
                    {row.title ?? "Untitled conversation"}
                  </td>
                  <td className="py-3 text-slate-500">{row.messageCount}</td>
                  <td className="py-3 text-xs text-slate-400">
                    {fmtDate(row.updatedAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </Panel>
  );
}
function Feedback({
  rows,
  update,
  review,
}: {
  rows: any[];
  update: any;
  review: any;
}) {
  const [query, setQuery] = useState("");
  const [modeFilter, setModeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [range, setRange] = useState("7");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [now] = useState(() => Date.now());
  const mode = (feature: string | null | undefined) =>
    modeForAdminFeature(feature ?? "");
  const kind = (row: any) =>
    Number(row.rating) >= 4
      ? "helpful"
      : Number(row.rating) <= 2
        ? "needs_review"
        : "reported";
  const category = (row: any) => {
    const reason = String(row.reason ?? "").toLowerCase();
    if (reason.includes("salah")) return "incorrect";
    if (reason.includes("jelas")) return "unclear";
    if (reason.includes("relevan")) return "irrelevant";
    if (reason.includes("natural")) return "unnatural";
    if (reason.includes("panjang")) return "too_long";
    return row.reason ? "other" : "unclassified";
  };
  const needsReview = (row: any) =>
    ["new", "reviewing"].includes(row.status) && Number(row.rating) <= 3;
  const filtered = rows.filter((row: any) => {
    const haystack =
      `${row.userName ?? ""} ${row.title ?? ""} ${row.reason ?? ""}`.toLowerCase();
    const withinRange =
      range === "all" ||
      now - new Date(row.createdAt).getTime() <= Number(range) * 86_400_000;
    return (
      needsReview(row) &&
      (!query || haystack.includes(query.toLowerCase())) &&
      (modeFilter === "all" ||
        mode(row.mode ?? row.feature).toLowerCase() === modeFilter) &&
      (statusFilter === "all" || row.status === statusFilter) &&
      (categoryFilter === "all" || category(row) === categoryFilter) &&
      withinRange
    );
  });
  const selected = rows.find((row: any) => row.id === selectedId);
  const helpful = rows.filter((row: any) => kind(row) === "helpful").length;
  const reviewCount = rows.filter(needsReview).length;
  const resolved = rows.filter((row: any) => row.status === "resolved").length;
  const helpfulRate = rows.length
    ? Math.round((helpful / rows.length) * 100)
    : 0;
  const openDetail = (row: any) => {
    setSelectedId(row.id);
    if (row.conversationId && row.consentToShare && needsReview(row))
      review.mutate({ conversationId: row.conversationId });
  };
  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Metric
          label="Total feedback"
          value={rows.length}
          detail="All submitted ratings"
        />
        <Metric
          label="Helpful"
          value={helpful}
          detail={`${helpfulRate}% of total`}
        />
        <Metric
          label="Needs review"
          value={reviewCount}
          detail="Negative or pending"
          alert={reviewCount > 0}
        />
        <Metric label="Resolved" value={resolved} detail="Closed feedback" />
      </div>
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_300px]">
        <Panel
          title="Needs attention"
          eyebrow="Feedback yang perlu ditindaklanjuti."
        >
          <div className="mb-4 grid gap-2 md:grid-cols-[minmax(200px,1fr)_repeat(4,minmax(120px,auto))]">
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari feedback…"
              aria-label="Cari feedback"
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-orange-400"
            />
            <select
              value={modeFilter}
              onChange={(event) => setModeFilter(event.target.value)}
              aria-label="Filter mode"
              className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold"
            >
              <option value="all">All modes</option>
              <option value="tutor">Tutor</option>
              <option value="practice">Practice</option>
              <option value="conversation">Conversation</option>
              <option value="review">Review</option>
            </select>
            <select
              value={categoryFilter}
              onChange={(event) => setCategoryFilter(event.target.value)}
              aria-label="Filter kategori"
              className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold"
            >
              <option value="all">All categories</option>
              <option value="incorrect">Incorrect</option>
              <option value="unclear">Unclear</option>
              <option value="irrelevant">Irrelevant</option>
              <option value="unnatural">Unnatural</option>
              <option value="too_long">Too long</option>
              <option value="other">Other</option>
            </select>
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              aria-label="Filter status"
              className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold"
            >
              <option value="all">All statuses</option>
              <option value="new">New</option>
              <option value="reviewing">In review</option>
              <option value="resolved">Resolved</option>
              <option value="dismissed">Dismissed</option>
            </select>
            <select
              value={range}
              onChange={(event) => setRange(event.target.value)}
              aria-label="Filter waktu"
              className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold"
            >
              <option value="7">Last 7 days</option>
              <option value="30">Last 30 days</option>
              <option value="90">Last 90 days</option>
              <option value="all">All time</option>
            </select>
          </div>
          {filtered.length === 0 ? (
            <Empty text="Tidak ada feedback yang perlu ditinjau." />
          ) : (
            <div className="space-y-2">
              {filtered.map((row: any) => (
                <div
                  key={row.id}
                  className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3 ${selectedId === row.id ? "border-orange-400 bg-orange-50/40" : "border-slate-100"}`}
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-rose-50 px-2 py-1 text-[10px] font-black uppercase text-rose-700">
                        Needs review
                      </span>
                      <span className="rounded-md bg-slate-100 px-2 py-1 text-[10px] font-bold text-slate-600">
                        {mode(row.mode ?? row.feature)}
                      </span>
                      <span className="text-xs text-slate-400">
                        {fmtDate(row.createdAt)}
                      </span>
                    </div>
                    <p className="mt-2 truncate text-sm font-bold text-slate-800">
                      {row.reason ?? "Feedback tanpa kategori"}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {row.userName ??
                        `User #${String(row.userId ?? "").slice(0, 6)}`}{" "}
                      ·{" "}
                      {buildConversationTitle(
                        row.title,
                        row.mode ?? row.feature,
                      )}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={row.status}
                      onChange={(event) =>
                        update.mutate({
                          id: row.id,
                          status: event.target.value,
                        })
                      }
                      aria-label={`Status feedback ${row.id}`}
                      className="rounded-lg border border-slate-200 px-2 py-1.5 text-xs font-bold"
                    >
                      <option value="new">New</option>
                      <option value="reviewing">In review</option>
                      <option value="resolved">Resolved</option>
                      <option value="dismissed">Dismissed</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => openDetail(row)}
                      className="rounded-lg border border-orange-300 px-3 py-1.5 text-xs font-bold text-orange-700 hover:bg-orange-50"
                    >
                      View detail
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Panel>
        <Panel
          title="Top issues"
          eyebrow="Kategori dari feedback yang perlu ditinjau."
        >
          <div className="space-y-3">
            {[
              "unclear",
              "irrelevant",
              "unnatural",
              "incorrect",
              "too_long",
            ].map((item) => {
              const count = rows.filter(
                (row: any) => needsReview(row) && category(row) === item,
              ).length;
              return (
                <div key={item}>
                  <div className="flex justify-between text-xs font-bold text-slate-600">
                    <span>{item.replace("_", " ")}</span>
                    <span>{count}</span>
                  </div>
                  <div className="mt-1 h-1.5 rounded-full bg-slate-100">
                    <div
                      className="h-1.5 rounded-full bg-orange-400"
                      style={{
                        width: `${reviewCount ? Math.max(4, (count / reviewCount) * 100) : 0}%`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Panel>
      </div>
      {selectedId ? (
        <div
          role="dialog"
          aria-label="Feedback detail"
          className="fixed inset-y-0 right-0 z-50 w-full max-w-md overflow-y-auto border-l border-slate-200 bg-white p-5 shadow-2xl"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.16em] text-orange-600">
                Feedback detail
              </p>
              <h2 className="mt-1 text-xl font-black text-slate-900">
                {selected?.reason ?? "Feedback"}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => {
                setSelectedId(null);
                review.reset();
              }}
              className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold"
            >
              Close
            </button>
          </div>
          {selected ? (
            <div className="mt-5 space-y-4">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-md bg-rose-50 px-2 py-1 text-xs font-bold text-rose-700">
                  Needs review
                </span>
                <span className="rounded-md bg-slate-100 px-2 py-1 text-xs font-bold text-slate-700">
                  {mode(selected.feature)}
                </span>
                <span className="text-xs text-slate-400">
                  {fmtDate(selected.createdAt)}
                </span>
              </div>
              <div className="grid gap-2 text-sm">
                <p>
                  <span className="font-bold text-slate-500">User:</span>{" "}
                  {selected.userName ??
                    `User #${String(selected.userId ?? "").slice(0, 6)}`}
                </p>
                <p>
                  <span className="font-bold text-slate-500">Topic:</span>{" "}
                  {buildConversationTitle(selected.title, selected.feature)}
                </p>
                <p>
                  <span className="font-bold text-slate-500">Context:</span>{" "}
                  {String(selected.context?.program ?? "General Japanese")} ·{" "}
                  {String(selected.context?.level ?? "-")}
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3 text-sm text-slate-700">
                <p className="mb-1 text-xs font-bold uppercase text-slate-400">
                  User feedback
                </p>
                <p>{selected.reason ?? "Tidak ada catatan tambahan."}</p>
              </div>
              {review.isPending ? (
                <p className="text-sm text-slate-500">
                  Memuat jawaban terkait…
                </p>
              ) : review.error ? (
                <p className="text-sm font-semibold text-rose-700">
                  {review.error.message}
                </p>
              ) : review.data ? (
                <div className="space-y-2">
                  <p className="text-xs font-bold uppercase text-slate-400">
                    Relevant messages
                  </p>
                  {review.data.messages.map((message: any) => (
                    <div
                      key={message.id}
                      className="rounded-xl border border-blue-100 bg-blue-50/40 p-3 text-sm"
                    >
                      <p className="mb-1 text-[10px] font-bold uppercase text-slate-400">
                        {message.role}
                      </p>
                      <p className="whitespace-pre-wrap text-slate-700">
                        {message.content}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-400">
                  Pesan hanya tersedia jika user menyetujui pembagian feedback.
                </p>
              )}
              <div className="flex gap-2 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() =>
                    update.mutate({ id: selected.id, status: "reviewing" })
                  }
                  className="rounded-lg border border-blue-200 px-3 py-2 text-xs font-bold text-blue-700"
                >
                  Mark in review
                </button>
                <button
                  type="button"
                  onClick={() =>
                    update.mutate({ id: selected.id, status: "resolved" })
                  }
                  className="rounded-lg bg-orange-500 px-3 py-2 text-xs font-bold text-white"
                >
                  Resolve
                </button>
              </div>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

// Retained as a migration reference for the previous feedback layout.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function LegacyFeedback({ rows, update }: { rows: any[]; update: any }) {
  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-3">
        <Metric
          label="Open"
          value={rows.filter((x: any) => x.status === "new").length}
          detail="Perlu ditinjau"
        />
        <Metric
          label="Helpful"
          value={rows.filter((x: any) => x.rating === "helpful").length}
          detail="Positif"
        />
        <Metric
          label="Needs review"
          value={rows.filter((x: any) => x.rating !== "helpful").length}
          detail="Rating lain"
        />
      </div>
      <Panel title="Feedback queue">
        {rows.length === 0 ? (
          <Empty text="Belum ada feedback yang dapat ditinjau." />
        ) : (
          <div className="space-y-2">
            {rows.map((row: any) => (
              <div
                key={row.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-100 p-3"
              >
                <div>
                  <p className="text-sm font-bold">
                    {row.rating ?? "Unrated"} · {row.reason ?? "Tanpa alasan"}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    {fmtDate(row.createdAt)}
                  </p>
                </div>
                <select
                  value={row.status}
                  onChange={(e) =>
                    update.mutate({ id: row.id, status: e.target.value })
                  }
                  className="rounded-lg border border-slate-200 px-2 py-1 text-xs"
                >
                  <option value="new">new</option>
                  <option value="reviewing">reviewing</option>
                  <option value="resolved">resolved</option>
                  <option value="dismissed">dismissed</option>
                </select>
              </div>
            ))}
          </div>
        )}
      </Panel>
    </div>
  );
}
function Usage({
  rows,
  summary,
  days,
  setDays,
}: {
  rows: any[];
  summary?: any;
  days: 7 | 30 | 90;
  setDays: (days: 7 | 30 | 90) => void;
}) {
  const [metric, setMetric] = useState<"requests" | "tokens">("requests");
  const modes = [
    ["tutor", "Tutor", "bg-orange-500"],
    ["practice", "Practice", "bg-violet-500"],
    ["conversation", "Conversation", "bg-sky-500"],
    ["review", "Review", "bg-emerald-500"],
  ] as const;
  const formatTokens = (value: number) =>
    value >= 1_000_000
      ? `${(value / 1_000_000).toFixed(1)}M`
      : value >= 1_000
        ? `${(value / 1_000).toFixed(1)}K`
        : String(value);
  const formatSeconds = (value: number) =>
    value > 0 ? `${(value / 1000).toFixed(1)} s` : "—";
  const formatCost = (value: number | null | undefined) =>
    value == null
      ? "—"
      : new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
          maximumFractionDigits: 4,
        }).format(value);
  const byMode = new Map<string, any>(
    (summary?.byMode ?? []).map((item: any) => [item.mode, item]),
  );
  const maxModeRequests = Math.max(
    1,
    ...modes.map(([id]) => Number(byMode.get(id)?.requests ?? 0)),
  );
  const trend = summary?.trend ?? [];
  const maxTrendValue = Math.max(
    1,
    ...trend.map((item: any) =>
      Number(metric === "tokens" ? (item.tokens ?? 0) : (item.requests ?? 0)),
    ),
  );
  const actionLabel = (feature: string) =>
    feature === "conversation"
      ? "Conversation"
      : feature === "generated_practice" || feature === "practice"
        ? "Practice"
        : feature === "review" || feature === "planner"
          ? "Review"
          : "Tutor";
  const statusLabel = (row: any) =>
    row.status !== "success"
      ? "Failed"
      : Number(row.latencyMs ?? 0) > 5000
        ? "Slow"
        : "Success";
  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <Metric
          label="AI requests"
          value={summary?.requests ?? 0}
          detail={`${days} hari terakhir`}
        />
        <Metric
          label="Active users"
          value={summary?.activeUsers ?? 0}
          detail="unique learners"
        />
        <Metric
          label="Tokens used"
          value={formatTokens(summary?.totalTokens ?? 0)}
          detail={`${formatTokens(summary?.inputTokens ?? 0)} input · ${formatTokens(summary?.outputTokens ?? 0)} output`}
        />
        <Metric
          label={summary?.costAvailable ? "Estimated cost" : "Usage status"}
          value={
            summary?.costAvailable
              ? formatCost(summary.estimatedCost)
              : "Tracked"
          }
          detail={
            summary?.costAvailable
              ? "pricing provider"
              : "pricing belum dipetakan"
          }
        />
        <Metric
          label="Avg cost / request"
          value={
            summary?.costAvailable && summary.requests
              ? formatCost(summary.estimatedCost / summary.requests)
              : "—"
          }
          detail={summary?.costAvailable ? "estimated" : "tanpa angka palsu"}
        />
      </div>
      <Panel
        title="Usage Trend"
        eyebrow="Requests dan tokens"
        action={
          <div className="flex items-center gap-2">
            <div className="flex rounded-lg bg-slate-100 p-1 text-xs font-bold">
              {(["requests", "tokens"] as const).map((item) => (
                <button
                  key={item}
                  onClick={() => setMetric(item)}
                  className={`rounded-md px-2.5 py-1.5 capitalize ${metric === item ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"}`}
                >
                  {item}
                </button>
              ))}
            </div>
            <select
              value={days}
              onChange={(event) =>
                setDays(Number(event.target.value) as 7 | 30 | 90)
              }
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs font-bold"
            >
              <option value={7}>7 hari</option>
              <option value={30}>30 hari</option>
              <option value={90}>90 hari</option>
            </select>
          </div>
        }
      >
        {trend.length === 0 ? (
          <Empty text="Belum ada data trend." />
        ) : (
          <div className="rounded-xl bg-slate-50 px-3 pb-3 pt-5">
            <div className="flex h-32 items-end gap-1">
              {trend.map((item: any) => {
                const value = Number(
                  metric === "tokens"
                    ? (item.tokens ?? 0)
                    : (item.requests ?? 0),
                );
                const barHeight = Math.max(
                  8,
                  Math.round((value / maxTrendValue) * 128),
                );
                return (
                  <div
                    key={item.day}
                    title={`${item.day}: ${value}`}
                    className="flex h-full min-w-3 flex-1 flex-col items-center justify-end"
                  >
                    <div
                      className={`w-full max-w-6 rounded-t-md ${metric === "tokens" ? "bg-violet-400" : "bg-orange-500"}`}
                      style={{ height: `${barHeight}px` }}
                    />
                    <span className="mt-2 text-[9px] text-slate-400">
                      {String(item.day).slice(5)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </Panel>
      <Panel title="Usage by learning mode">
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {modes.map(([id, label, color]) => {
            const item = byMode.get(id);
            const requests = Number(item?.requests ?? 0);
            return (
              <div
                key={id}
                className="rounded-xl border border-slate-100 bg-slate-50 p-4"
              >
                <div className="flex items-center justify-between">
                  <p className="font-bold">{label}</p>
                  <span className="text-lg font-black">{requests}</span>
                </div>
                <div className="mt-3 h-2 rounded-full bg-slate-200">
                  <div
                    className={`h-2 rounded-full ${color}`}
                    style={{ width: `${(requests / maxModeRequests) * 100}%` }}
                  />
                </div>
                <p className="mt-2 text-xs text-slate-500">
                  {formatTokens(
                    Number(item?.inputTokens ?? 0) +
                      Number(item?.outputTokens ?? 0),
                  )}{" "}
                  tokens
                </p>
              </div>
            );
          })}
        </div>
      </Panel>
      <div className="grid gap-5 xl:grid-cols-2">
        <Panel title="Performance" eyebrow="Operational health">
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl bg-slate-50 p-3">
              <p className="text-xs text-slate-500">Avg response</p>
              <p className="mt-1 font-black">
                {formatSeconds(summary?.avgLatencyMs ?? 0)}
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-3">
              <p className="text-xs text-slate-500">P95 response</p>
              <p className="mt-1 font-black">
                {formatSeconds(summary?.p95LatencyMs ?? 0)}
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-3">
              <p className="text-xs text-slate-500">Fastest</p>
              <p className="mt-1 font-black">
                {formatSeconds(summary?.fastestLatencyMs ?? 0)}
              </p>
            </div>
            <div className="rounded-xl bg-amber-50 p-3">
              <p className="text-xs text-amber-700">Slow requests</p>
              <p className="mt-1 font-black text-amber-900">
                {summary?.slowRequests ?? 0}
              </p>
            </div>
          </div>
          <p className="mt-4 text-xs text-slate-500">
            Success rate:{" "}
            <span className="font-bold text-emerald-600">
              {summary?.successRate ?? 0}%
            </span>
          </p>
        </Panel>
        <Panel
          title={
            summary?.costAvailable
              ? "Cost by learning mode"
              : "Cost unavailable"
          }
          eyebrow="Pricing integrity"
        >
          {summary?.costAvailable ? (
            <div className="grid gap-2 sm:grid-cols-2">
              {modes.map(([id, label]) => (
                <div
                  key={id}
                  className="flex items-center justify-between rounded-xl border border-slate-100 px-3 py-2 text-sm"
                >
                  <span className="font-bold">{label}</span>
                  <span>{formatCost(summary.costByMode?.[id] ?? 0)}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm leading-6 text-slate-600">
              Usage dan token tetap dicatat. Biaya belum ditampilkan karena
              pricing provider belum cocok dengan event usage.
            </p>
          )}
        </Panel>
      </div>
      <Panel title="Recent usage events" eyebrow="Raw telemetry">
        {rows.length === 0 ? (
          <Empty text="Belum ada usage event." />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] text-left text-sm">
              <thead className="text-xs uppercase text-slate-400">
                <tr>
                  <th className="pb-3">Mode</th>
                  <th>Action</th>
                  <th>Tokens</th>
                  <th>Response</th>
                  <th>Status</th>
                  <th>Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.slice(0, 30).map((row: any) => (
                  <tr key={row.id}>
                    <td className="py-3 font-semibold capitalize">
                      {modeForAdminFeature(row.mode ?? row.feature)}
                    </td>
                    <td className="py-3 text-slate-500">
                      {actionLabel(row.mode ?? row.feature)}
                    </td>
                    <td className="py-3 text-slate-500">
                      {formatTokens(
                        (row.inputTokens ?? 0) + (row.outputTokens ?? 0),
                      )}
                      {row.usageKind === "estimated" ? (
                        <span
                          className="ml-1 text-[10px] text-amber-600"
                          title="Token diperkirakan dari reservation/provider fallback"
                        >
                          est.
                        </span>
                      ) : null}
                    </td>
                    <td className="py-3 text-slate-500">
                      {formatSeconds(row.latencyMs ?? 0)}
                    </td>
                    <td className="py-3 text-xs font-bold">
                      {statusLabel(row)}
                    </td>
                    <td className="py-3 text-xs text-slate-500">
                      {fmtDate(row.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Panel>
    </div>
  );
}
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function LegacyUsage({
  rows,
  usageByMode,
}: {
  rows: any[];
  usageByMode: Record<string, number>;
}) {
  return (
    <div className="space-y-5">
      <Panel title="Usage by mode">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {Object.entries(usageByMode).map(([mode, count]) => (
            <div key={mode} className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs font-bold uppercase text-slate-400">
                {mode}
              </p>
              <p className="mt-2 text-2xl font-black">{count}</p>
              <p className="text-xs text-slate-500">requests</p>
            </div>
          ))}
        </div>
      </Panel>
      <Panel title="Latest usage events">
        <div className="overflow-x-auto">
          {rows.length === 0 ? (
            <Empty text="Belum ada usage event." />
          ) : (
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="text-xs uppercase text-slate-400">
                <tr>
                  <th className="pb-3">Feature</th>
                  <th>Provider</th>
                  <th>Tokens</th>
                  <th>Latency</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.slice(0, 30).map((row: any) => (
                  <tr key={row.id}>
                    <td className="py-3 font-semibold">
                      {row.mode ?? row.feature}
                    </td>
                    <td className="py-3 text-slate-500">
                      {row.provider ?? "—"}
                    </td>
                    <td className="py-3 text-slate-500">
                      {(row.inputTokens ?? 0) + (row.outputTokens ?? 0)}
                    </td>
                    <td className="py-3 text-slate-500">
                      {row.latencyMs ?? "—"} ms
                    </td>
                    <td className="py-3 text-xs font-bold">{row.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </Panel>
    </div>
  );
}
// Retained temporarily as internal reference; runtime settings are code/environment managed.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function Settings({
  data,
  config,
  killSwitch,
}: {
  data: any;
  config: any;
  killSwitch: any;
}) {
  const enabled = Boolean(data?.globalEnabled);
  return (
    <div className="grid gap-5 xl:grid-cols-2">
      <Panel title="Global AI switch" eyebrow="Safety first">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="font-bold">
              Runtime {enabled ? "enabled" : "disabled"}
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Mematikan ini menghentikan jalur AI untuk user.
            </p>
          </div>
          <button
            onClick={() => {
              if (
                window.confirm(`${enabled ? "Matikan" : "Nyalakan"} global AI?`)
              )
                killSwitch.mutate({ enabled: !enabled });
            }}
            className={`rounded-xl px-4 py-2 text-sm font-bold text-white ${enabled ? "bg-emerald-600" : "bg-slate-500"}`}
          >
            {killSwitch.isPending
              ? "Saving…"
              : enabled
                ? "Enabled"
                : "Disabled"}
          </button>
        </div>
      </Panel>
      <Panel title="Models & providers">
        {config?.providers?.length ? (
          <div className="space-y-2">
            {config.providers.map((provider: any) => (
              <div
                key={provider.id}
                className="flex justify-between rounded-xl border border-slate-100 p-3"
              >
                <div>
                  <p className="text-sm font-bold">{provider.name}</p>
                  <p className="text-xs text-slate-400">{provider.model}</p>
                </div>
                <span
                  className={`text-xs font-bold ${provider.enabled ? "text-emerald-600" : "text-slate-400"}`}
                >
                  {provider.enabled ? "Enabled" : "Disabled"}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <Empty text="Belum ada provider." />
        )}
      </Panel>
      <Panel title="Voice / TTS">
        <p className="text-sm leading-6 text-slate-600">
          TTS browser digunakan sebagai fallback. Provider suara eksternal belum
          dikonfigurasi di admin.
        </p>
        <span className="mt-3 inline-flex rounded-full bg-sky-50 px-2.5 py-1 text-xs font-bold text-sky-700">
          Browser speech fallback
        </span>
      </Panel>
      <Panel title="Safety & guardrails">
        <div className="space-y-3">
          <Status
            label="Active exam lock"
            ok
            detail="Enforced before retrieval/provider"
          />
          <Status label="Official score mutation" ok detail="Blocked" />
          <Status
            label="Cross-user access"
            ok
            detail="Scoped by learner identity"
          />
        </div>
      </Panel>
    </div>
  );
}
