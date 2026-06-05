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

/**
 * Local content store. Phase 5 reads/writes mock data here; Phase 7 will replace
 * mutations with API service calls and use this store purely for cache/state.
 */
interface ContentState {
  projects: Project[];
  technologies: Technology[];
  experiences: Experience[];
  gallery: GalleryImage[];
  settings: SiteSettings;

  setProjects: (p: Project[]) => void;
  upsertProject: (p: Project) => void;
  removeProject: (id: string) => void;

  setTechnologies: (t: Technology[]) => void;
  upsertTechnology: (t: Technology) => void;
  removeTechnology: (id: string) => void;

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
  technologies: mockTech,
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

  setTechnologies: (technologies) => set({ technologies }),
  upsertTechnology: (t) =>
    set((s) => {
      const exists = s.technologies.find((x) => x.id === t.id);
      return {
        technologies: exists
          ? s.technologies.map((x) => (x.id === t.id ? t : x))
          : [...s.technologies, t],
      };
    }),
  removeTechnology: (id) =>
    set((s) => ({ technologies: s.technologies.filter((t) => t.id !== id) })),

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
