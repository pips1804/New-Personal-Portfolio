import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import { useSettings } from '@/hooks/useSettings';

interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

interface ApiResponse {
  total: {
    [year: string]: number;
    lastYear: number;
  };
  contributions: ContributionDay[];
}

export const GithubSection = () => {
  const { data: settings } = useSettings();
  const githubUrl = settings?.github_url || 'https://github.com/pips1804';
  const username = githubUrl.split('/').filter(Boolean).pop() || 'pips1804';

  const [contributions, setContributions] = useState<ContributionDay[]>([]);
  const [totalCount, setTotalCount] = useState<number>(2115);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`)
      .then((res) => res.json())
      .then((data: ApiResponse) => {
        if (cancelled) return;
        if (data?.contributions && Array.isArray(data.contributions)) {
          setContributions(data.contributions);
          setTotalCount(data.total?.lastYear ?? data.contributions.reduce((acc, c) => acc + c.count, 0));
        }
      })
      .catch(() => {
        if (cancelled) return;
        const mockDays: ContributionDay[] = [];
        const now = new Date();
        for (let i = 364; i >= 0; i--) {
          const d = new Date(now);
          d.setDate(d.getDate() - i);
          const count = Math.random() > 0.4 ? Math.floor(Math.random() * 8) : 0;
          const level = count === 0 ? 0 : count < 3 ? 1 : count < 6 ? 2 : count < 9 ? 3 : 4;
          mockDays.push({
            date: d.toISOString().split('T')[0],
            count,
            level,
          });
        }
        setContributions(mockDays);
        setTotalCount(1420);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [username]);

  // Group days into 52 weeks (each week has 7 days)
  const weeks: ContributionDay[][] = [];
  let currentWeek: ContributionDay[] = [];

  contributions.forEach((day) => {
    currentWeek.push(day);
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  });
  if (currentWeek.length > 0) {
    weeks.push(currentWeek);
  }

  return (
    <section id="github" className="relative px-4 md:px-8 py-20 border-t border-glass-border">
      <div className="mx-auto max-w-5xl space-y-10">
        {/* Top Header Bar */}
        <div className="flex items-end justify-between flex-wrap gap-4">
          <div className="space-y-2">
            <div className="mono-label flex items-center gap-2">
              <span>05</span>
              <span className="text-text-muted">—</span>
              <span>open source & activity</span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-semibold tracking-tight text-text-primary">
              Github
            </h2>
          </div>

          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 uppercase font-mono text-xs tracking-wider text-text-muted hover:text-text-primary transition-colors"
          >
            <span>@{username.toUpperCase()}</span>
            <FiArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

        {/* Center Responsive Dot-Matrix Contribution Grid (No Horizontal Scrollbar) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="w-full overflow-hidden py-2"
        >
          <div className="flex items-center justify-between w-full gap-0.5 sm:gap-1 md:gap-1.5">
            {isLoading
              ? Array.from({ length: 52 }).map((_, wIdx) => (
                  <div key={wIdx} className="flex flex-col gap-1 sm:gap-1.5 flex-1 items-center">
                    {Array.from({ length: 7 }).map((_, dIdx) => (
                      <div
                        key={dIdx}
                        className="w-1 h-1 sm:w-1.5 sm:h-1.5 md:w-2 md:h-2 rounded-full bg-white/10 animate-pulse"
                      />
                    ))}
                  </div>
                ))
              : weeks.map((week, wIdx) => (
                  <div key={wIdx} className="flex flex-col gap-1 sm:gap-1.5 flex-1 items-center justify-center">
                    {week.map((day) => {
                      let dotClasses = 'w-1 h-1 sm:w-1.5 sm:h-1.5 bg-white/20';
                      if (day.level === 1 || (day.count > 0 && day.count <= 2)) {
                        dotClasses = 'w-1 h-1 sm:w-1.5 sm:h-1.5 bg-white/40';
                      } else if (day.level === 2 || (day.count > 2 && day.count <= 5)) {
                        dotClasses = 'w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white/75';
                      } else if (day.level === 3 || (day.count > 5 && day.count <= 8)) {
                        dotClasses = 'w-1.5 h-1.5 sm:w-2.5 sm:h-2.5 bg-white shadow-[0_0_6px_rgba(255,255,255,0.7)]';
                      } else if (day.level >= 4 || day.count > 8) {
                        dotClasses = 'w-2 h-2 sm:w-3 sm:h-3 bg-white shadow-[0_0_10px_rgba(255,255,255,0.95)]';
                      }

                      return (
                        <div
                          key={day.date}
                          title={`${day.count} contribution${day.count === 1 ? '' : 's'} on ${day.date}`}
                          className="flex items-center justify-center h-2.5 w-2.5 sm:h-3 sm:w-3 md:h-3.5 md:w-3.5 group cursor-pointer"
                        >
                          <div
                            className={`rounded-full transition-all duration-200 group-hover:scale-125 group-hover:bg-white group-hover:shadow-[0_0_8px_rgba(255,255,255,1)] ${dotClasses}`}
                          />
                        </div>
                      );
                    })}
                  </div>
                ))}
          </div>
        </motion.div>

        {/* Bottom Monospace Summary Bar */}
        <div className="font-mono text-xs uppercase tracking-widest text-text-muted">
          {totalCount.toLocaleString()} CONTRIBUTIONS IN THE LAST YEAR
        </div>
      </div>
    </section>
  );
};
