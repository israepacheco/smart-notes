"use client";

import { Note } from "@/types/note";
import { Calendar, Tag, Trash2, Download, FileText, File } from "lucide-react";
import { motion } from "framer-motion";

interface NoteCardProps {
  note: Note;
  onDelete: (id: string) => void;
  onEdit: (note: Note) => void;
  onExportTxt: (note: Note) => void;
}

export function NoteCard({ note, onDelete, onEdit, onExportTxt }: NoteCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="group relative overflow-hidden rounded-2xl border border-white/20 bg-white/50 p-6 shadow-premium backdrop-blur-sm transition-all hover:shadow-xl dark:bg-gray-900/50"
    >
      <div className="flex items-start justify-between">
        <div>
          <span className="inline-flex items-center gap-1 rounded-full bg-brand-primary/10 px-2.5 py-0.5 text-xs font-medium text-brand-primary">
            <Tag size={10} />
            {note.category}
          </span>
          <h3 className="mt-3 font-outfit text-xl font-semibold text-gray-900 dark:text-white">
            {note.title}
          </h3>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => onExportTxt(note)}
            className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
            title="Exportar TXT"
          >
            <FileText size={18} />
          </button>
          <button
            onClick={() => onDelete(note.id)}
            className="rounded-lg p-2 text-gray-400 hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-900/30"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
        {note.content}
      </p>

      <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-4 dark:border-gray-800">
        <div className="flex items-center gap-1.5 text-xs text-gray-400">
          <Calendar size={12} />
          {new Date(note.createdAt).toLocaleDateString("es-ES", {
            day: "numeric",
            month: "short",
          })}
        </div>
        <button
          onClick={() => onEdit(note)}
          className="text-sm font-medium text-brand-primary hover:underline"
        >
          Editar nota
        </button>
      </div>
    </motion.div>
  );
}
