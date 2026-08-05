import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import type { Project } from '@shared/types/project';
import { ProjectCard } from './ProjectCard';

interface ProjectStackedCarouselProps {
  projects: Project[];
  onOpenModal: (project: Project) => void;
}

export const ProjectStackedCarousel = ({
  projects,
  onOpenModal,
}: ProjectStackedCarouselProps) => {
  const [active, setActive] = useState(0);

  if (projects.length === 0) return null;

  const nextCard = () => setActive((prev) => (prev + 1) % projects.length);
  const prevCard = () => setActive((prev) => (prev - 1 + projects.length) % projects.length);

  return (
    <div className="relative w-full max-w-4xl mx-auto flex flex-col items-center py-8">
      {/* 3D Stacked Cards Container */}
      <div className="relative w-full max-w-md aspect-[16/10] flex items-center justify-center overflow-visible my-4">
        {projects.map((project, index) => {
          // Calculate offset position relative to active card
          let offset = index - active;
          if (offset < -Math.floor(projects.length / 2)) {
            offset += projects.length;
          } else if (offset > Math.floor(projects.length / 2)) {
            offset -= projects.length;
          }

          const isActive = offset === 0;
          const isPrev = offset === -1 || (active === 0 && index === projects.length - 1);
          const isNext = offset === 1 || (active === projects.length - 1 && index === 0);

          // Only render visible cards in stack (active, prev, next)
          if (!isActive && !isPrev && !isNext && Math.abs(offset) > 1) {
            return null;
          }

          let x = 0;
          let rotate = 0;
          let scale = 0.9;
          let zIndex = 10;
          let opacity = 0.5;

          if (isActive) {
            x = 0;
            rotate = 0;
            scale = 1;
            zIndex = 30;
            opacity = 1;
          } else if (offset < 0) {
            x = -140;
            rotate = -6;
            scale = 0.88;
            zIndex = 20;
            opacity = 0.65;
          } else if (offset > 0) {
            x = 140;
            rotate = 6;
            scale = 0.88;
            zIndex = 20;
            opacity = 0.65;
          }

          return (
            <motion.div
              key={project.id}
              initial={false}
              animate={{
                x,
                rotate,
                scale,
                zIndex,
                opacity,
              }}
              transition={{
                duration: 0.45,
                ease: [0.16, 1, 0.3, 1],
              }}
              onClick={() => setActive(index)}
              className="absolute w-full max-w-sm sm:max-w-md aspect-[16/10] cursor-pointer select-none"
            >
              <ProjectCard project={project} onOpen={onOpenModal} />
            </motion.div>
          );
        })}
      </div>

      {/* Navigation Controls & Dot Indicators */}
      <div className="flex items-center gap-6 mt-6 z-40">
        <button
          type="button"
          onClick={prevCard}
          aria-label="Previous project"
          className="h-10 w-10 rounded-full glass-card border border-glass-border flex items-center justify-center text-text-secondary hover:text-text-primary hover:scale-105 transition-all"
        >
          <FiChevronLeft size={18} />
        </button>

        <div className="flex items-center gap-2">
          {projects.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Go to project ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                i === active ? 'w-6 bg-text-primary' : 'w-2 bg-glass-border hover:bg-text-muted'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={nextCard}
          aria-label="Next project"
          className="h-10 w-10 rounded-full glass-card border border-glass-border flex items-center justify-center text-text-secondary hover:text-text-primary hover:scale-105 transition-all"
        >
          <FiChevronRight size={18} />
        </button>
      </div>
    </div>
  );
};
