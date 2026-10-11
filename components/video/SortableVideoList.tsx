"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

type SortableItem = { id: string };

function SortableRow({
  id, label, index, count, disabled, onMove, children,
}: {
  id: string;
  label: string;
  index: number;
  count: number;
  disabled: boolean;
  onMove: (from: number, to: number) => void;
  children: ReactNode;
}) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({ id, disabled });
  const buttonClass = "flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-orange-50 hover:text-orange-600 focus-visible:outline-2 focus-visible:outline-orange-500 disabled:cursor-not-allowed disabled:opacity-30";

  return (
    <div
      ref={setNodeRef}
      role="listitem"
      data-sortable-id={id}
      className={`relative flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-4 ${isDragging ? "z-10 shadow-lg ring-2 ring-orange-300" : "hover:border-orange-100"}`}
      style={{ transform: CSS.Transform.toString(transform), transition }}
    >
      <div className="flex shrink-0 flex-col items-center gap-1">
        <button
          ref={setActivatorNodeRef}
          type="button"
          {...attributes}
          {...listeners}
          aria-label={`Geser ${label}`}
          aria-roledescription="item yang dapat diurutkan"
          disabled={disabled}
          className={`${buttonClass} touch-none cursor-grab active:cursor-grabbing`}
          title="Geser untuk mengubah urutan"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
            {[6, 12, 18].map((y) => <g key={y}><circle cx="9" cy={y} r="1.5" /><circle cx="15" cy={y} r="1.5" /></g>)}
          </svg>
        </button>
        <span className="text-[10px] font-bold tabular-nums text-slate-400" aria-label={`Urutan ${index + 1}`}>{index + 1}</span>
        <div className="flex">
          <button type="button" className={buttonClass} aria-label={`Naikkan ${label}`} title="Naikkan satu posisi" disabled={disabled || index === 0} onClick={() => onMove(index, index - 1)}>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4"><path d="m6 14 6-6 6 6" /></svg>
          </button>
          <button type="button" className={buttonClass} aria-label={`Turunkan ${label}`} title="Turunkan satu posisi" disabled={disabled || index === count - 1} onClick={() => onMove(index, index + 1)}>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4"><path d="m6 10 6 6 6-6" /></svg>
          </button>
        </div>
      </div>
      {children}
    </div>
  );
}

export function SortableVideoList<T extends SortableItem>({
  items, label, itemLabel, onReorder, disabled = false, renderItem,
}: {
  items: T[];
  label: string;
  itemLabel: (item: T) => string;
  onReorder: (orderedIds: string[]) => Promise<unknown>;
  disabled?: boolean;
  renderItem: (item: T, index: number) => ReactNode;
}) {
  const id = useId();
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );
  const [localItems, setLocalItems] = useState<T[] | null>(null);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState("");
  const [error, setError] = useState<string | null>(null);
  const savingRef = useRef(false);
  const displayed = localItems ?? items;
  const locked = disabled || saving;

  async function move(from: number, to: number) {
    if (locked || savingRef.current || from === to || from < 0 || to < 0 || to >= displayed.length) return;
    savingRef.current = true;
    const reordered = arrayMove(displayed, from, to);
    setLocalItems(reordered);
    setSaving(true);
    setError(null);
    setStatus("Menyimpan urutan...");
    try {
      await onReorder(reordered.map((item) => item.id));
      setStatus("Urutan tersimpan.");
    } catch (cause) {
      setStatus("");
      setError(cause instanceof Error ? cause.message : "Urutan gagal disimpan. Silakan coba lagi.");
    } finally {
      setLocalItems(null);
      setSaving(false);
      savingRef.current = false;
    }
  }

  function handleDragEnd({ active, over }: DragEndEvent) {
    if (!over) return;
    void move(displayed.findIndex((item) => item.id === active.id), displayed.findIndex((item) => item.id === over.id));
  }

  function itemName(itemId: string | number) {
    const item = displayed.find((item) => item.id === itemId);
    return item ? itemLabel(item) : "Item";
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-500">
        <p>Geser pegangan atau gunakan panah naik/turun. Urutan tersimpan otomatis.</p>
        <p role="status" aria-label="Status urutan" aria-live="polite" className="text-orange-600">{status}</p>
      </div>
      {error ? <p role="alert" aria-label="Gagal menyimpan urutan" className="rounded-xl bg-red-50 px-4 py-3 text-xs font-semibold text-red-700">{error}</p> : null}
      <DndContext
        id={id}
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
        accessibility={{
          screenReaderInstructions: { draggable: "Tekan spasi untuk mulai menggeser. Gunakan panah atas atau bawah untuk mengubah posisi. Tekan spasi untuk menyimpan atau Escape untuk membatalkan." },
          announcements: {
            onDragStart: ({ active }) => `${itemName(active.id)} dipilih.`,
            onDragOver: ({ active, over }) => over ? `${itemName(active.id)} di posisi ${displayed.findIndex((item) => item.id === over.id) + 1}.` : undefined,
            onDragEnd: ({ active, over }) => over ? `${itemName(active.id)} dipindahkan ke posisi ${displayed.findIndex((item) => item.id === over.id) + 1}.` : "Penggeseran dibatalkan.",
            onDragCancel: () => "Penggeseran dibatalkan.",
          },
        }}
      >
        <SortableContext items={displayed.map((item) => item.id)} strategy={verticalListSortingStrategy}>
          <div role="list" aria-label={label} aria-busy={saving} className="space-y-3">
            {displayed.map((item, index) => (
              <SortableRow key={item.id} id={item.id} label={itemLabel(item)} index={index} count={displayed.length} disabled={locked} onMove={(from, to) => { void move(from, to); }}>
                {renderItem(item, index)}
              </SortableRow>
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
}
