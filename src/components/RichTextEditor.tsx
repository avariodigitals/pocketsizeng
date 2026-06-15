"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import { Bold, Italic, Heading1, Heading2, List, ListOrdered, Quote, Undo, Redo } from "lucide-react";

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
}

export default function RichTextEditor({ value, onChange, placeholder = "Write something...", rows = 8 }: RichTextEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({ placeholder }),
    ],
    content: value,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  if (!editor) return <div className="rounded-lg border border-[#E8DCC8] bg-white px-3 py-2 text-sm text-slate-400">Loading editor...</div>;

  const btn = (action: () => void, active: boolean, icon: React.ReactNode) => (
    <button
      type="button"
      onClick={action}
      className={`rounded-md p-1.5 transition-colors ${active ? "bg-[#00B8A9]/10 text-[#00B8A9]" : "text-slate-500 hover:bg-[#F6F4EF] hover:text-[#0A1A2F]"}`}
    >
      {icon}
    </button>
  );

  return (
    <div className="rounded-lg border border-[#E8DCC8] bg-white overflow-hidden">
      <div className="flex flex-wrap items-center gap-1 border-b border-[#E8DCC8] bg-[#F6F4EF]/50 px-3 py-2">
        {btn(() => editor.chain().focus().toggleBold().run(), editor.isActive("bold"), <Bold size={14} />)}
        {btn(() => editor.chain().focus().toggleItalic().run(), editor.isActive("italic"), <Italic size={14} />)}
        <div className="mx-1 h-4 w-px bg-[#E8DCC8]" />
        {btn(() => editor.chain().focus().toggleHeading({ level: 1 }).run(), editor.isActive("heading", { level: 1 }), <Heading1 size={14} />)}
        {btn(() => editor.chain().focus().toggleHeading({ level: 2 }).run(), editor.isActive("heading", { level: 2 }), <Heading2 size={14} />)}
        <div className="mx-1 h-4 w-px bg-[#E8DCC8]" />
        {btn(() => editor.chain().focus().toggleBulletList().run(), editor.isActive("bulletList"), <List size={14} />)}
        {btn(() => editor.chain().focus().toggleOrderedList().run(), editor.isActive("orderedList"), <ListOrdered size={14} />)}
        {btn(() => editor.chain().focus().toggleBlockquote().run(), editor.isActive("blockquote"), <Quote size={14} />)}
        <div className="mx-1 h-4 w-px bg-[#E8DCC8]" />
        {btn(() => editor.chain().focus().undo().run(), false, <Undo size={14} />)}
        {btn(() => editor.chain().focus().redo().run(), false, <Redo size={14} />)}
      </div>
      <div style={{ minHeight: `${rows * 24}px` }}>
        <EditorContent
          editor={editor}
          className="prose prose-sm max-w-none px-3 py-2 text-sm text-[#0A1A2F] [&_p]:my-1 [&_ul]:my-1 [&_ol]:my-1 [&_blockquote]:my-1 [&_h1]:text-lg [&_h1]:font-bold [&_h1]:my-2 [&_h2]:text-base [&_h2]:font-semibold [&_h2]:my-2 [&_.ProseMirror-focused]:outline-none [&_[data-placeholder]]:before:text-slate-400 [&_[data-placeholder]]:before:content-[attr(data-placeholder)] [&_[data-placeholder]]:before:pointer-events-none [&_[data-placeholder]]:before:float-left [&_[data-placeholder]]:before:h-0"
        />
      </div>
    </div>
  );
}
