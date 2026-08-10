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
const GALLERY_STORAGE_KEY = 'portfolio_gallery_cache';
const DEFAULT_CATEGORIES = ['frontend', 'backend', 'database', 'devops', 'tools'];

const deduplicateTechs = (techs: Technology[]): Technology[] => {
  const nameMap = new Map<string, Technology>();
  const isUuid = (id?: string) => Boolean(id && /^[0-9a-f]{8}-/i.test(id));

  techs.forEach((t) => {
    const key = t.name.trim().toLowerCase();
    if (!nameMap.has(key)) {
      nameMap.set(key, t);
    } else {
      const existing = nameMap.get(key)!;
      const updated: Technology = {
        ...existing,
        id: isUuid(t.id) ? t.id : existing.id,
        category: t.category || existing.category,
        icon_url: t.icon_url || existing.icon_url,
        is_featured: Boolean(existing.is_featured || t.is_featured),
        order_index: existing.order_index ?? t.order_index,
      };
      nameMap.set(key, updated);
    }
  });
  return Array.from(nameMap.values());
};

const getStoredTech = (): Technology[] => {
  try {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(TECH_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return deduplicateTechs(parsed);
        }
      }
    }
  } catch {
    // Fallback
  }
  return deduplicateTechs(mockTech);
};

const saveTech = (techs: Technology[]) => {
  try {
    if (typeof window !== 'undefined') {
      const unique = deduplicateTechs(techs);
      localStorage.setItem(TECH_STORAGE_KEY, JSON.stringify(unique));
    }
  } catch {
    // Fallback
  }
};

const getStoredGallery = (): GalleryImage[] => {
  try {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(GALLERY_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    }
  } catch {
    // Fallback
  }
  return mockGallery;
};

const saveGallery = (gallery: GalleryImage[]) => {
  try {
    if (typeof window !== 'undefined') {
      localStorage.setItem(GALLERY_STORAGE_KEY, JSON.stringify(gallery));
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
  gallery: getStoredGallery(),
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
      const stored = getStoredTech();
      const mergedTechs = deduplicateTechs([...stored, ...technologies]);
      const catSet = new Set([...s.techCategories, ...mergedTechs.map((t) => t.category.toLowerCase())]);
      const mergedCats = Array.from(catSet);

      saveTech(mergedTechs);
      saveCategories(mergedCats);
      return { technologies: mergedTechs, techCategories: mergedCats };
    }),
  upsertTechnology: (t) =>
    set((s) => {
      const nextTechs = deduplicateTechs([...s.technologies.filter((x) => x.id !== t.id && x.name.toLowerCase() !== t.name.toLowerCase()), t]);
      const cat = t.category.toLowerCase();
      const updatedCats = s.techCategories.includes(cat) ? s.techCategories : [...s.techCategories, cat];

      saveTech(nextTechs);
      saveCategories(updatedCats);
      return {
        techCategories: updatedCats,
        technologies: nextTechs,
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

  setGallery: (gallery) =>
    set(() => {
      const stored = getStoredGallery();
      const map = new Map<string, GalleryImage>();
      stored.forEach((g) => map.set(g.id, g));
      gallery.forEach((g) => map.set(g.id, g));
      const merged = Array.from(map.values());
      saveGallery(merged);
      return { gallery: merged };
    }),
  addGalleryImage: (g) =>
    set((s) => {
      const next = [...s.gallery, g];
      saveGallery(next);
      return { gallery: next };
    }),
  upsertGalleryImage: (g) =>
    set((s) => {
      const next = s.gallery.some((x) => x.id === g.id)
        ? s.gallery.map((x) => (x.id === g.id ? g : x))
        : [...s.gallery, g];
      saveGallery(next);
      return { gallery: next };
    }),
  removeGalleryImage: (id) =>
    set((s) => {
      const next = s.gallery.filter((g) => g.id !== id);
      saveGallery(next);
      return { gallery: next };
    }),

  setSettings: (settings) => set({ settings }),
}));
