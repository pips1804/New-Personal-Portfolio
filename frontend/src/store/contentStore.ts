import { create } from 'zustand';
import type { Project } from '@shared/types/project';
import type { Technology } from '@shared/types/tech';
import type { Experience } from '@shared/types/experience';
import type { GalleryImage } from '@shared/types/gallery';
import type { SiteSettings } from '@shared/types/settings';
import {
  mockProjects,
  mockTech,
  mockExperiences,
  mockGallery,
  mockSettings,
} from '@/utils/mockData';

const TECH_STORAGE_KEY = 'portfolio_technologies_cache';
const CAT_STORAGE_KEY = 'portfolio_tech_categories';
const DEFAULT_CATEGORIES = ['frontend', 'backend', 'database', 'devops', 'tools'];

const getStoredTech = (): Technology[] => {
  try {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(TECH_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    }
  } catch {
    // Fallback
  }
  return mockTech;
};

const saveTech = (techs: Technology[]) => {
  try {
    if (typeof window !== 'undefined') {
      localStorage.setItem(TECH_STORAGE_KEY, JSON.stringify(techs));
    }
  } catch {
    // Fallback
  }
};

const getStoredCategories = (): string[] => {
  try {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(CAT_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    }
  } catch {
    // Fallback
  }
  return DEFAULT_CATEGORIES;
};

const saveCategories = (cats: string[]) => {
  try {
    if (typeof window !== 'undefined') {
      localStorage.setItem(CAT_STORAGE_KEY, JSON.stringify(cats));
    }
  } catch {
    // Fallback
  }
};

interface ContentState {
  projects: Project[];
  technologies: Technology[];
  techCategories: string[];
  experiences: Experience[];
  gallery: GalleryImage[];
  settings: SiteSettings;

  setProjects: (p: Project[]) => void;
  upsertProject: (p: Project) => void;
  removeProject: (id: string) => void;

  setTechnologies: (t: Technology[]) => void;
  upsertTechnology: (t: Technology) => void;
  removeTechnology: (id: string) => void;
  toggleTechFeatured: (id: string) => void;

  addTechCategory: (cat: string) => void;
  removeTechCategory: (cat: string) => void;

  setExperiences: (e: Experience[]) => void;
  upsertExperience: (e: Experience) => void;
  removeExperience: (id: string) => void;

  setGallery: (g: GalleryImage[]) => void;
  addGalleryImage: (g: GalleryImage) => void;
  upsertGalleryImage: (g: GalleryImage) => void;
  removeGalleryImage: (id: string) => void;

  setSettings: (s: SiteSettings) => void;
}

export const useContentStore = create<ContentState>((set) => ({
  projects: mockProjects,
  technologies: getStoredTech(),
  techCategories: getStoredCategories(),
  experiences: mockExperiences,
  gallery: mockGallery,
  settings: mockSettings,

  setProjects: (projects) => set({ projects }),
  upsertProject: (p) =>
    set((s) => {
      const exists = s.projects.find((x) => x.id === p.id);
      return {
        projects: exists
          ? s.projects.map((x) => (x.id === p.id ? p : x))
          : [...s.projects, p],
      };
    }),
  removeProject: (id) =>
    set((s) => ({ projects: s.projects.filter((p) => p.id !== id) })),

  setTechnologies: (technologies) =>
    set((s) => {
      // Merge backend items with local cache to avoid overwriting user edits
      const stored = getStoredTech();
      const techMap = new Map<string, Technology>();
      stored.forEach((t) => techMap.set(t.id, t));
      technologies.forEach((t) => {
        if (!techMap.has(t.id)) techMap.set(t.id, t);
      });
      const mergedTechs = Array.from(techMap.values());
      const catSet = new Set([...s.techCategories, ...mergedTechs.map((t) => t.category.toLowerCase())]);
      const mergedCats = Array.from(catSet);

      saveTech(mergedTechs);
      saveCategories(mergedCats);
      return { technologies: mergedTechs, techCategories: mergedCats };
    }),
  upsertTechnology: (t) =>
    set((s) => {
      const exists = s.technologies.find((x) => x.id === t.id);
      const cat = t.category.toLowerCase();
      const updatedCats = s.techCategories.includes(cat) ? s.techCategories : [...s.techCategories, cat];
      const updatedTechs = exists
        ? s.technologies.map((x) => (x.id === t.id ? t : x))
        : [...s.technologies, t];

      saveTech(updatedTechs);
      saveCategories(updatedCats);
      return {
        techCategories: updatedCats,
        technologies: updatedTechs,
      };
    }),
  removeTechnology: (id) =>
    set((s) => {
      const nextTechs = s.technologies.filter((t) => t.id !== id);
      saveTech(nextTechs);
      return { technologies: nextTechs };
    }),
  toggleTechFeatured: (id) =>
    set((s) => {
      const nextTechs = s.technologies.map((t) =>
        t.id === id ? { ...t, is_featured: !t.is_featured } : t
      );
      saveTech(nextTechs);
      return { technologies: nextTechs };
    }),

  addTechCategory: (cat) =>
    set((s) => {
      const normalized = cat.trim().toLowerCase();
      if (!normalized || s.techCategories.includes(normalized)) return s;
      const nextCats = [...s.techCategories, normalized];
      saveCategories(nextCats);
      return { techCategories: nextCats };
    }),
  removeTechCategory: (cat) =>
    set((s) => {
      const normalized = cat.toLowerCase();
      const nextCats = s.techCategories.filter((c) => c !== normalized);
      saveCategories(nextCats);
      const fallbackCat = nextCats[0] || 'general';
      const nextTechs = s.technologies.map((t) =>
        t.category.toLowerCase() === normalized
          ? { ...t, category: fallbackCat }
          : t
      );
      saveTech(nextTechs);
      return {
        techCategories: nextCats,
        technologies: nextTechs,
      };
    }),

  setExperiences: (experiences) => set({ experiences }),
  upsertExperience: (e) =>
    set((s) => {
      const exists = s.experiences.find((x) => x.id === e.id);
      return {
        experiences: exists
          ? s.experiences.map((x) => (x.id === e.id ? e : x))
          : [...s.experiences, e],
      };
    }),
  removeExperience: (id) =>
    set((s) => ({ experiences: s.experiences.filter((e) => e.id !== id) })),

  setGallery: (gallery) => set({ gallery }),
  addGalleryImage: (g) => set((s) => ({ gallery: [...s.gallery, g] })),
  upsertGalleryImage: (g) =>
    set((s) => ({
      gallery: s.gallery.some((x) => x.id === g.id)
        ? s.gallery.map((x) => (x.id === g.id ? g : x))
        : [...s.gallery, g],
    })),
  removeGalleryImage: (id) =>
    set((s) => ({ gallery: s.gallery.filter((g) => g.id !== id) })),

  setSettings: (settings) => set({ settings }),
}));
