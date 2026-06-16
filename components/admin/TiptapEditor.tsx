"use client";

import React, { useRef, useState, useEffect } from "react";
import { useEditor, EditorContent, Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Underline } from "@tiptap/extension-underline";
import { Link } from "@tiptap/extension-link";
import { TextAlign } from "@tiptap/extension-text-align";
import { Table } from "@tiptap/extension-table";
import { TableRow } from "@tiptap/extension-table-row";
import { TableCell } from "@tiptap/extension-table-cell";
import { TableHeader } from "@tiptap/extension-table-header";
import TiptapImage from "@tiptap/extension-image";

type TiptapEditorProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  enableImageUpload?: boolean;
};

export default function TiptapEditor({ value, onChange, placeholder, enableImageUpload = false }: TiptapEditorProps) {
  const [isCodeMode, setIsCodeMode] = useState(false);
  const [htmlValue, setHtmlValue] = useState(value);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sync internal state when external value changes
  useEffect(() => {
    if (value !== htmlValue) {
      setHtmlValue(value);
      if (editor && editor.getHTML() !== value) {
        editor.commands.setContent(value, { emitUpdate: false });
      }
    }
  }, [value]);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        link: false,
        underline: false,
      }),
      Underline,
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: "text-[#F97316] underline cursor-pointer",
        },
      }),
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
      Table.configure({
        HTMLAttributes: {
          class: "border-collapse w-full my-4 border border-slate-200 rounded-xl overflow-hidden",
        },
      }),
      TableRow,
      TableCell.configure({
        HTMLAttributes: {
          class: "border border-slate-200 p-2 text-xs font-semibold text-slate-800",
        },
      }),
      TableHeader.configure({
        HTMLAttributes: {
          class: "border border-slate-200 p-2 bg-slate-50 font-bold text-xs text-slate-600",
        },
      }),
      TiptapImage.extend({
        addNodeView() {
          return ({ node }) => {
            const dom = document.createElement("img");
            dom.src = node.attrs.src ?? "";
            dom.alt = node.attrs.alt ?? "";
            dom.style.maxWidth = "100%";
            dom.style.borderRadius = "0.75rem";
            dom.style.margin = "0.5rem 0";
            dom.style.border = "1px solid #e2e8f0";
            dom.style.display = "block";
            dom.style.cursor = "default";
            return { dom };
          };
        },
      }),
    ],
    content: value,
    onUpdate: ({ editor }) => {
      const currentHtml = editor.getHTML();
      setHtmlValue(currentHtml);
      onChange(currentHtml);
    },
    editorProps: {
      attributes: {
        class: "tiptap focus:outline-none",
      },
    },
  });

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editor) return;
    e.target.value = "";

    setIsUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Upload gagal");
      editor.chain().focus().setImage({ src: data.url, alt: file.name }).run();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Upload gagal");
    } finally {
      setIsUploading(false);
    }
  };

  // Handle switching to HTML Code mode
  const handleSwitchToCode = () => {
    if (editor) {
      const currentHtml = editor.getHTML();
      setHtmlValue(currentHtml);
    }
    setIsCodeMode(true);
  };

  // Handle switching to Visual mode
  const handleSwitchToVisual = () => {
    setIsCodeMode(false);
    if (editor) {
      editor.commands.setContent(htmlValue, { emitUpdate: false });
    }
  };

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newVal = e.target.value;
    setHtmlValue(newVal);
    onChange(newVal);
  };

  if (!editor) {
    return (
      <div className="h-[200px] flex items-center justify-center bg-slate-50/50 rounded-2xl border border-slate-100">
        <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 animate-pulse">
          Memuat Editor...
        </span>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-100 bg-white shadow-sm overflow-hidden focus-within:ring-1 focus-within:ring-orange-200 transition-all">
      {/* Editor Styles */}
      <style>{`
        .tiptap {
          outline: none;
          min-height: 160px;
          max-height: 400px;
          overflow-y: auto;
          padding: 1rem;
          font-size: 0.75rem;
          font-weight: 600;
          color: #1e293b;
          line-height: 1.625;
        }
        .tiptap p {
          margin-bottom: 0.5rem;
        }
        .tiptap p:last-child {
          margin-bottom: 0;
        }
        .tiptap h2 {
          font-size: 1.125rem;
          font-weight: 800;
          color: #0f172a;
          margin-top: 1rem;
          margin-bottom: 0.5rem;
        }
        .tiptap h3 {
          font-size: 0.875rem;
          font-weight: 800;
          color: #0f172a;
          margin-top: 0.75rem;
          margin-bottom: 0.25rem;
        }
        .tiptap ul {
          list-style-type: disc;
          padding-left: 1.25rem;
          margin-bottom: 0.5rem;
        }
        .tiptap ol {
          list-style-type: decimal;
          padding-left: 1.25rem;
          margin-bottom: 0.5rem;
        }
        .tiptap li {
          margin-bottom: 0.25rem;
        }
        .tiptap blockquote {
          border-left: 3px solid #f97316;
          padding-left: 0.75rem;
          color: #64748b;
          font-style: italic;
          margin: 0.75rem 0;
        }
        .tiptap table {
          border-collapse: collapse;
          width: 100%;
          margin: 1rem 0;
          border: 1px solid #e2e8f0;
          border-radius: 0.5rem;
          overflow: hidden;
        }
        .tiptap th, .tiptap td {
          border: 1px solid #cbd5e1;
          padding: 0.5rem;
          text-align: left;
        }
        .tiptap th {
          background-color: #f8fafc;
          font-weight: 700;
          color: #475569;
        }
        .tiptap a {
          color: #f97316;
          text-decoration: underline;
          cursor: pointer;
        }
        .tiptap ruby {
          font-size: 1.15em;
          ruby-position: over;
        }
        .tiptap rt {
          font-size: 0.55em;
          color: #64748b;
          font-weight: normal;
        }
        .tiptap img {
          max-width: 100%;
          border-radius: 0.75rem;
          margin: 0.5rem 0;
          border: 1px solid #e2e8f0;
        }
        .tiptap img.ProseMirror-selectednode {
          outline: 2px solid #f97316;
          outline-offset: 2px;
        }
      `}</style>

      {/* Toolbar */}
      <div className="bg-slate-50/50 border-b border-slate-100 p-2 flex flex-wrap items-center justify-between gap-2">
        {/* Left: WYSIWYG Tools (Visible only in Visual Mode) */}
        <div className="flex flex-wrap items-center gap-1">
          {!isCodeMode ? (
            <>
              {/* Text formatting */}
              <ToolbarButton
                active={editor.isActive("bold")}
                onClick={() => editor.chain().focus().toggleBold().run()}
                title="Bold"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 4h8a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z" />
                  <path d="M6 12h9a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z" />
                </svg>
              </ToolbarButton>

              <ToolbarButton
                active={editor.isActive("italic")}
                onClick={() => editor.chain().focus().toggleItalic().run()}
                title="Italic"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="19" y1="4" x2="10" y2="4" />
                  <line x1="14" y1="20" x2="5" y2="20" />
                  <line x1="15" y1="4" x2="9" y2="20" />
                </svg>
              </ToolbarButton>

              <ToolbarButton
                active={editor.isActive("underline")}
                onClick={() => editor.chain().focus().toggleUnderline().run()}
                title="Underline"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 3v7a6 6 0 0 0 6 6 6 6 0 0 0 6-6V3" />
                  <line x1="4" y1="21" x2="20" y2="21" />
                </svg>
              </ToolbarButton>

              <ToolbarButton
                active={editor.isActive("strike")}
                onClick={() => editor.chain().focus().toggleStrike().run()}
                title="Strike"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <path d="M16 4H9a3 3 0 0 0-2.83 4H17a3 3 0 0 1-2.83 4" />
                  <path d="M14 12a3 3 0 0 1 2.83 4H7a3 3 0 0 0 2.83 4h7" />
                </svg>
              </ToolbarButton>

              <div className="w-px h-4 bg-slate-200 mx-1" />

              {/* Headings */}
              <ToolbarButton
                active={editor.isActive("heading", { level: 2 })}
                onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
                title="Heading 2"
              >
                <span className="text-[10px] font-black tracking-tighter">H2</span>
              </ToolbarButton>

              <ToolbarButton
                active={editor.isActive("heading", { level: 3 })}
                onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
                title="Heading 3"
              >
                <span className="text-[10px] font-black tracking-tighter">H3</span>
              </ToolbarButton>

              <div className="w-px h-4 bg-slate-200 mx-1" />

              {/* Lists */}
              <ToolbarButton
                active={editor.isActive("bulletList")}
                onClick={() => editor.chain().focus().toggleBulletList().run()}
                title="Bullet List"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="9" y1="6" x2="20" y2="6" />
                  <line x1="9" y1="12" x2="20" y2="12" />
                  <line x1="9" y1="18" x2="20" y2="18" />
                  <circle cx="4" cy="6" r="1" fill="currentColor" />
                  <circle cx="4" cy="12" r="1" fill="currentColor" />
                  <circle cx="4" cy="18" r="1" fill="currentColor" />
                </svg>
              </ToolbarButton>

              <ToolbarButton
                active={editor.isActive("orderedList")}
                onClick={() => editor.chain().focus().toggleOrderedList().run()}
                title="Ordered List"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="10" y1="6" x2="21" y2="6" />
                  <line x1="10" y1="12" x2="21" y2="12" />
                  <line x1="10" y1="18" x2="21" y2="18" />
                  <path d="M4 6h1c0-1-.5-1-1-1" />
                  <path d="M4 10h2v2H4v-1h2" />
                </svg>
              </ToolbarButton>

              <ToolbarButton
                active={editor.isActive("blockquote")}
                onClick={() => editor.chain().focus().toggleBlockquote().run()}
                title="Blockquote"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </ToolbarButton>

              <div className="w-px h-4 bg-slate-200 mx-1" />

              {/* Alignments */}
              <ToolbarButton
                active={editor.isActive({ textAlign: "left" })}
                onClick={() => editor.chain().focus().setTextAlign("left").run()}
                title="Align Left"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="17" y1="10" x2="3" y2="10" />
                  <line x1="21" y1="6" x2="3" y2="6" />
                  <line x1="21" y1="14" x2="3" y2="14" />
                  <line x1="17" y1="18" x2="3" y2="18" />
                </svg>
              </ToolbarButton>

              <ToolbarButton
                active={editor.isActive({ textAlign: "center" })}
                onClick={() => editor.chain().focus().setTextAlign("center").run()}
                title="Align Center"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="10" x2="6" y2="10" />
                  <line x1="21" y1="6" x2="3" y2="6" />
                  <line x1="21" y1="14" x2="3" y2="14" />
                  <line x1="18" y1="18" x2="6" y2="18" />
                </svg>
              </ToolbarButton>

              <ToolbarButton
                active={editor.isActive({ textAlign: "right" })}
                onClick={() => editor.chain().focus().setTextAlign("right").run()}
                title="Align Right"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="21" y1="10" x2="7" y2="10" />
                  <line x1="21" y1="6" x2="3" y2="6" />
                  <line x1="21" y1="14" x2="3" y2="14" />
                  <line x1="21" y1="18" x2="7" y2="18" />
                </svg>
              </ToolbarButton>

              <ToolbarButton
                active={editor.isActive({ textAlign: "justify" })}
                onClick={() => editor.chain().focus().setTextAlign("justify").run()}
                title="Justify"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="21" y1="10" x2="3" y2="10" />
                  <line x1="21" y1="6" x2="3" y2="6" />
                  <line x1="21" y1="14" x2="3" y2="14" />
                  <line x1="21" y1="18" x2="3" y2="18" />
                </svg>
              </ToolbarButton>

              <div className="w-px h-4 bg-slate-200 mx-1" />

              {/* Link */}
              <ToolbarButton
                active={editor.isActive("link")}
                onClick={() => {
                  if (editor.isActive("link")) {
                    editor.chain().focus().unsetLink().run();
                  } else {
                    const url = window.prompt("Masukkan URL:");
                    if (url) {
                      editor.chain().focus().setLink({ href: url }).run();
                    }
                  }
                }}
                title="Link"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                </svg>
              </ToolbarButton>

              {/* Image Upload */}
              {enableImageUpload && (
                <>
                  <div className="w-px h-4 bg-slate-200 mx-1" />
                  <ToolbarButton
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isUploading}
                    title="Upload Gambar"
                  >
                    {isUploading ? (
                      <svg className="w-3.5 h-3.5 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                      </svg>
                    ) : (
                      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="3" width="18" height="18" rx="2" />
                        <circle cx="8.5" cy="8.5" r="1.5" />
                        <path d="M21 15l-5-5L5 21" />
                      </svg>
                    )}
                  </ToolbarButton>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    className="hidden"
                    onChange={handleImageUpload}
                  />
                </>
              )}

              <div className="w-px h-4 bg-slate-200 mx-1" />

              {/* Table Buttons */}
              <ToolbarButton
                active={editor.isActive("table")}
                onClick={() => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()}
                title="Insert Table"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <line x1="3" y1="9" x2="21" y2="9" />
                  <line x1="3" y1="15" x2="21" y2="15" />
                  <line x1="9" y1="3" x2="9" y2="21" />
                  <line x1="15" y1="3" x2="15" y2="21" />
                </svg>
              </ToolbarButton>

              {editor.isActive("table") && (
                <div className="flex items-center gap-0.5 bg-orange-50/50 p-0.5 rounded-lg border border-orange-100/30">
                  <MiniTableButton onClick={() => editor.chain().focus().addRowAfter().run()} title="Add Row Below">+</MiniTableButton>
                  <MiniTableButton onClick={() => editor.chain().focus().deleteRow().run()} title="Delete Row" textRed>-</MiniTableButton>
                  <div className="w-px h-3 bg-orange-200/40" />
                  <MiniTableButton onClick={() => editor.chain().focus().addColumnAfter().run()} title="Add Col After">+</MiniTableButton>
                  <MiniTableButton onClick={() => editor.chain().focus().deleteColumn().run()} title="Delete Col" textRed>-</MiniTableButton>
                  <div className="w-px h-3 bg-orange-200/40" />
                  <MiniTableButton onClick={() => editor.chain().focus().deleteTable().run()} title="Delete Table" textRed>Del</MiniTableButton>
                </div>
              )}

              <div className="w-px h-4 bg-slate-200 mx-1" />

              {/* History */}
              <ToolbarButton
                onClick={() => editor.chain().focus().undo().run()}
                disabled={!editor.can().undo()}
                title="Undo"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 7v6h6" />
                  <path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13" />
                </svg>
              </ToolbarButton>

              <ToolbarButton
                onClick={() => editor.chain().focus().redo().run()}
                disabled={!editor.can().redo()}
                title="Redo"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 7v6h-6" />
                  <path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7" />
                </svg>
              </ToolbarButton>
            </>
          ) : (
            <span className="text-[10px] font-extrabold text-slate-400 pl-2">
              HTML Source Code Mode
            </span>
          )}
        </div>

        {/* Right: Switcher Mode */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={handleSwitchToVisual}
            className={`px-3 py-1 rounded-xl text-[9px] font-black uppercase tracking-wider transition-all cursor-pointer ${
              !isCodeMode
                ? "bg-white text-[#F97316] shadow-sm ring-1 ring-slate-100/50"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            Visual
          </button>
          <button
            type="button"
            onClick={handleSwitchToCode}
            className={`px-3 py-1 rounded-xl text-[9px] font-black uppercase tracking-wider transition-all cursor-pointer ${
              isCodeMode
                ? "bg-white text-[#F97316] shadow-sm ring-1 ring-slate-100/50"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            Code HTML
          </button>
        </div>
      </div>

      {/* Editor Content Area */}
      <div className="bg-slate-50/20">
        {!isCodeMode ? (
          <EditorContent editor={editor} />
        ) : (
          <textarea
            value={htmlValue}
            onChange={handleTextareaChange}
            placeholder={placeholder || "Ketik kode HTML di sini..."}
            rows={8}
            className="w-full outline-none p-4 font-mono text-xs font-semibold text-slate-800 bg-slate-50/10 min-h-[160px] max-h-[400px] resize-y block border-0"
          />
        )}
      </div>
    </div>
  );
}

function ToolbarButton({
  active = false,
  disabled = false,
  onClick,
  children,
  title,
}: {
  active?: boolean;
  disabled?: boolean;
  onClick: () => void;
  children: React.ReactNode;
  title: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={`h-7 px-2 rounded-lg flex items-center justify-center transition-all cursor-pointer ${
        active
          ? "bg-orange-50 text-[#F97316] font-extrabold"
          : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
      } disabled:opacity-40 disabled:hover:bg-transparent disabled:cursor-not-allowed`}
    >
      {children}
    </button>
  );
}

function MiniTableButton({
  onClick,
  children,
  title,
  textRed = false,
}: {
  onClick: () => void;
  children: React.ReactNode;
  title: string;
  textRed?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      className={`h-5 px-1.5 rounded text-[9px] font-black uppercase flex items-center justify-center transition-all cursor-pointer ${
        textRed
          ? "text-rose-600 hover:bg-rose-50"
          : "text-slate-700 hover:bg-slate-200"
      }`}
    >
      {children}
    </button>
  );
}
