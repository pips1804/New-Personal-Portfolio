import { useState, useEffect } from 'react';
import { motion, type PanInfo } from 'framer-motion';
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
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (projects.length === 0) return null;

  const nextCard = () => setActive((prev) => (prev + 1) % projects.length);
  const prevCard = () => setActive((prev) => (prev - 1 + projects.length) % projects.length);

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    const threshold = 40;
    if (info.offset.x < -threshold) {
      nextCard();
    } else if (info.offset.x > threshold) {
      prevCard();
    }
  };

  return (
    <div className="relative w-full max-w-4xl mx-auto flex flex-col items-center py-4 sm:py-8 overflow-hidden px-2 sm:px-4">
      {/* 3D Stacked Cards Container with Touch Swipe Gesture */}
      <div className="relative w-full max-w-md h-[270px] sm:h-[310px] flex items-center justify-center overflow-visible my-2 sm:my-3">
        {projects.map((project, index) => {
          let offset = index - active;
          if (offset < -Math.floor(projects.length / 2)) {
            offset += projects.length;
          } else if (offset > Math.floor(projects.length / 2)) {
            offset -= projects.length;
          }

          const isActive = offset === 0;
          const isPrev = offset === -1 || (active === 0 && index === projects.length - 1);
          const isNext = offset === 1 || (active === projects.length - 1 && index === 0);

          if (!isActive && !isPrev && !isNext && Math.abs(offset) > 1) {
            return null;
          }

          let x = 0;
          let rotate = 0;
          let scale = 0.9;
          let zIndex = 10;
          let opacity = 0.3;

          if (isActive) {
            x = 0;
            rotate = 0;
            scale = 1;
            zIndex = 30;
            opacity = 1;
          } else if (offset < 0) {
            x = isMobile ? -20 : -140;
            rotate = isMobile ? -3 : -6;
            scale = isMobile ? 0.92 : 0.88;
            zIndex = 20;
            opacity = isMobile ? 0.4 : 0.65;
          } else if (offset > 0) {
            x = isMobile ? 20 : 140;
            rotate = isMobile ? 3 : 6;
            scale = isMobile ? 0.92 : 0.88;
            zIndex = 20;
            opacity = isMobile ? 0.4 : 0.65;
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
                duration: 0.4,
                ease: [0.16, 1, 0.3, 1],
              }}
              drag={isActive ? 'x' : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={isActive ? handleDragEnd : undefined}
              onClick={() => setActive(index)}
              className="absolute w-[94%] sm:w-full max-w-sm sm:max-w-md min-h-[215px] sm:min-h-[245px] cursor-pointer select-none touch-pan-y"
            >
              <ProjectCard project={project} onOpen={onOpenModal} />
            </motion.div>
          );
        })}
      </div>

      {/* Navigation Controls & Dot Indicators */}
      <div className="flex items-center gap-4 sm:gap-6 mt-4 sm:mt-6 relative z-10">
        <button
          type="button"
          onClick={prevCard}
          aria-label="Previous project"
          className="h-9 w-9 sm:h-10 sm:w-10 rounded-full glass-card border border-glass-border flex items-center justify-center text-text-secondary hover:text-text-primary active:scale-95 transition-all"
        >
          <FiChevronLeft size={18} />
        </button>

        <div className="flex items-center gap-1.5 sm:gap-2">
          {projects.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Go to project ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                i === active ? 'w-5 sm:w-6 bg-text-primary' : 'w-2 bg-glass-border hover:bg-text-muted'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={nextCard}
          aria-label="Next project"
          className="h-9 w-9 sm:h-10 sm:w-10 rounded-full glass-card border border-glass-border flex items-center justify-center text-text-secondary hover:text-text-primary active:scale-95 transition-all"
        >
          <FiChevronRight size={18} />
        </button>
      </div>
    </div>
  );
};
