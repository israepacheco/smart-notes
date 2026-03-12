"use client";

import { useState } from "react";
import { Note, Category, CategorySchema } from "@/types/note";
import { X, Plus, Save } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface NoteEditorProps {
  note?: Note | null;
  onSave: (note: Note) => void;
  onClose: () => void;
}

export function NoteEditor({ note, onSave, onClose }: NoteEditorProps) {
  const [title, setTitle] = useState(note?.title || "");
  const [content, setContent] = useState(note?.content || "");
  const [category, setCategory] = useState<Category>(note?.category || "Ideas");

  const categories = CategorySchema.options;

  const handleSave = () => {
    if (!title.trim()) return;
    
    const newNote: Note = {
      id: note?.id || crypto.randomUUID(),
      title,
      content,
      category,
      createdAt: note?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    onSave(newNote);
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/40 p-4 backdrop-blur-md"
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl dark:bg-gray-900"
      >
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4 dark:border-gray-800">
          <h2 className="font-outfit text-xl font-bold">
            {note ? "Editar Nota" : "Nueva Nota"}
          </h2>
          <button
            onClick={onClose}
            className="rounded-full p-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <input
            autoFocus
            type="text"
            placeholder="Título de la nota..."
            className="w-full bg-transparent text-3xl font-bold font-outfit focus:outline-none placeholder:text-gray-300"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                  category === cat
                    ? "bg-brand-primary text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-400"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <textarea
            placeholder="Empieza a escribir tus ideas..."
            className="h-64 w-full resize-none bg-transparent leading-relaxed focus:outline-none placeholder:text-gray-300"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </div>

        <div className="flex items-center justify-end border-t border-gray-100 px-6 py-4 dark:border-gray-800">
          <button
            onClick={handleSave}
            disabled={!title.trim()}
            className="flex items-center gap-2 rounded-xl bg-brand-primary px-6 py-2.5 font-bold text-white shadow-lg shadow-brand-primary/20 transition-all hover:scale-105 active:scale-95 disabled:opacity-50"
          >
            <Save size={18} />
            Guardar Nota
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
