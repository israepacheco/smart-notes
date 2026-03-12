"use client";

import { useState, useMemo } from "react";
import { useNotes } from "@/hooks/useNotes";
import { NoteCard } from "@/components/NoteCard";
import { NoteEditor } from "@/components/NoteEditor";
import { Category, Note, CategorySchema } from "@/types/note";
import { Plus, Search, BrainCircuit, SlidersHorizontal, Inbox } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const { notes, addNote, updateNote, deleteNote, isLoaded } = useNotes();
  const [isEditing, setIsEditing] = useState(false);
  const [currentNote, setCurrentNote] = useState<Note | null>(null);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category | "Todas">("Todas");

  const filteredNotes = useMemo(() => {
    return notes.filter((note) => {
      const matchesSearch =
        note.title.toLowerCase().includes(search.toLowerCase()) ||
        note.content.toLowerCase().includes(search.toLowerCase());
      const matchesCategory =
        activeCategory === "Todas" || note.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [notes, search, activeCategory]);

  const handleExportTxt = (note: Note) => {
    const element = document.createElement("a");
    const file = new Blob([`${note.title}\n\n${note.content}\n\nFecha: ${new Date(note.createdAt).toLocaleString()}\nCategoría: ${note.category}`], {
      type: "text/plain",
    });
    element.href = URL.createObjectURL(file);
    element.download = `${note.title.replace(/\s+/g, "_")}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const categories = ["Todas", ...CategorySchema.options];

  if (!isLoaded) return null;

  return (
    <main className="min-h-screen pb-20 pt-8 sm:pt-16 px-4 sm:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-brand-primary">
            <BrainCircuit size={32} strokeWidth={2.5} />
            <span className="font-outfit text-2xl font-bold tracking-tight">SmartNotes</span>
          </div>
          <p className="text-gray-500 font-medium">Guarda tus ideas con inteligencia.</p>
        </div>
        
        <button
          onClick={() => {
            setCurrentNote(null);
            setIsEditing(true);
          }}
          className="flex items-center justify-center gap-2 rounded-2xl bg-brand-primary px-8 py-4 font-bold text-white shadow-xl shadow-brand-primary/25 transition-all hover:scale-105 active:scale-95"
        >
          <Plus size={20} strokeWidth={3} />
          Crear Nueva Nota
        </button>
      </div>

      {/* Toolbar */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-8">
        <div className="md:col-span-8 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Buscar notas inteligentemente..."
            className="w-full rounded-2xl border-none bg-white/80 p-4 pl-12 font-medium shadow-premium focus:ring-2 focus:ring-brand-primary/20 dark:bg-gray-900/80 outline-none"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="md:col-span-4 flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
           <SlidersHorizontal size={18} className="text-gray-400 shrink-0 mx-2" />
           {categories.map((cat) => (
             <button
               key={cat}
               onClick={() => setActiveCategory(cat as any)}
               className={`shrink-0 rounded-xl px-4 py-2 text-sm font-bold transition-all ${
                 activeCategory === cat
                   ? "bg-white text-brand-primary shadow-md dark:bg-gray-800"
                   : "text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
               }`}
             >
               {cat}
             </button>
           ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredNotes.length > 0 ? (
            filteredNotes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onDelete={deleteNote}
                onEdit={(n) => {
                  setCurrentNote(n);
                  setIsEditing(true);
                }}
                onExportTxt={handleExportTxt}
              />
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="col-span-full py-20 text-center"
            >
              <div className="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4 dark:bg-gray-800">
                <Inbox size={48} className="text-gray-300" />
              </div>
              <h3 className="text-xl font-bold text-gray-400">No se encontraron notas</h3>
              <p className="text-gray-400">Intenta con otra búsqueda o categoría.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {isEditing && (
          <NoteEditor
            note={currentNote}
            onClose={() => setIsEditing(false)}
            onSave={(n) => {
              if (currentNote) updateNote(n);
              else addNote(n);
            }}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
