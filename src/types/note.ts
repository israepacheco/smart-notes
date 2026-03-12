import { z } from "zod";

export const CategorySchema = z.enum(["Personal", "Trabajo", "Ideas", "Importante", "Otros"]);
export type Category = z.infer<typeof CategorySchema>;

export const NoteSchema = z.object({
  id: z.string(),
  title: z.string().min(1, "El título es obligatorio"),
  content: z.string(),
  category: CategorySchema,
  createdAt: z.string(),
  updatedAt: z.string(),
});

export type Note = z.infer<typeof NoteSchema>;

export interface NoteState {
  notes: Note[];
  categories: Category[];
  searchQuery: string;
  selectedCategory: Category | "All";
}
