import type { ReactNode } from 'react';

interface SkillBadge {
  name: string;
  color: string;
  wordmarkClass: string;
  displayText: string;
  icon: ReactNode;
}

const SKILLS_MARQUEE: SkillBadge[] = [
  {
    name: 'AWS',
    displayText: 'aws',
    color: '#FF9900',
    wordmarkClass: 'font-sans font-bold tracking-tight text-lg lowercase text-slate-100',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <path
          d="M5 14.5c4.2 3 10 3 14-.4M17.2 13.4l2.2-.3-.6 2.1"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M5 10.5L7.5 6l2.5 4.5M6 9h3M11.5 6l1 4.5 1.2-3.5 1.2 3.5L16 6"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: 'Azure',
    displayText: 'Azure',
    color: '#38BDF8',
    wordmarkClass: 'font-sans font-semibold tracking-normal text-base text-slate-100',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <path
          d="M13.5 4L6 18h4.5l3-5.5L16 18h4L13.5 4Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: 'Kubernetes',
    displayText: 'kubernetes',
    color: '#326CE5',
    wordmarkClass: 'font-display font-medium tracking-tight text-base lowercase text-slate-100',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <polygon
          points="12,3 19.5,7.2 19.5,16.8 12,21 4.5,16.8 4.5,7.2"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M12 6.5v3M12 14.5v3M7.2 9.2l2.6 1.5M14.2 13.3l2.6 1.5M16.8 9.2l-2.6 1.5M9.8 13.3l-2.6 1.5"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: 'Docker',
    displayText: 'docker',
    color: '#2496ED',
    wordmarkClass: 'font-sans font-bold tracking-tight text-base lowercase text-slate-100',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <rect x="6" y="9" width="3" height="2.5" stroke="currentColor" strokeWidth="1.4" />
        <rect x="10" y="9" width="3" height="2.5" stroke="currentColor" strokeWidth="1.4" />
        <rect x="14" y="9" width="3" height="2.5" stroke="currentColor" strokeWidth="1.4" />
        <rect x="10" y="5.8" width="3" height="2.5" stroke="currentColor" strokeWidth="1.4" />
        <path
          d="M3.5 13.5h15c1.5 0 2.5-.8 2.8-1.8-.8-.5-2-.4-2.6.2C17.8 16.5 14 19 9.5 19c-4 0-6-2.3-6-5.5Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: 'Terraform',
    displayText: 'Terraform',
    color: '#844FBA',
    wordmarkClass: 'font-display font-semibold tracking-tight text-base text-slate-100',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <path
          d="M4 5.5l5 2.8v5.6L4 11.1V5.5Zm6 3.4l5 2.8v5.6l-5-2.8V8.9Zm6 2.8l4-2.3v5.6l-4 2.3v-5.6ZM10 15.6l5 2.8V21l-5-2.8v-2.6Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: 'Helm',
    displayText: 'HELM',
    color: '#60A5FA',
    wordmarkClass: 'font-display font-bold tracking-[0.18em] text-sm uppercase text-slate-100',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="5.5" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="12" cy="12" r="1.8" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M12 3v3.5M12 17.5V21M3 12h3.5M17.5 12H21M5.6 5.6l2.5 2.5M15.9 15.9l2.5 2.5M18.4 5.6l-2.5 2.5M8.1 15.9l-2.5 2.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: 'Python',
    displayText: 'python',
    color: '#FACC15',
    wordmarkClass: 'font-sans font-medium tracking-tight text-base lowercase text-slate-100',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <path
          d="M12 4c-3.2 0-3 1.4-3 1.4V8h6v1H7.5S5 8.7 5 12s2.2 3.2 2.2 3.2H9V13c0-1.4 1.2-2.5 2.6-2.5h3.8c1.1 0 2-.9 2-2V5.8S17.7 4 12 4Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M12 20c3.2 0 3-1.4 3-1.4V16H9v-1h7.5s2.5.3 2.5-3-2.2-3.2-2.2-3.2H15V11c0 1.4-1.2 2.5-2.6 2.5H8.6c-1.1 0-2 .9-2 2v2.7S6.3 20 12 20Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: 'Linux',
    displayText: 'Linux',
    color: '#E2E8F0',
    wordmarkClass: 'font-mono font-semibold tracking-normal text-sm text-slate-100',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <rect
          x="3.5"
          y="4.5"
          width="17"
          height="15"
          rx="2.5"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M7.5 10l2.8 2.2-2.8 2.3M12 14.5h4.5"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: 'Nginx',
    displayText: 'NGINX',
    color: '#10B981',
    wordmarkClass: 'font-display font-bold tracking-[0.14em] text-sm uppercase text-[#10B981]',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <polygon
          points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M9 15.5v-7l6 7v-7"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: 'Coralogix',
    displayText: 'Coralogix',
    color: '#34D399',
    wordmarkClass: 'font-display font-semibold tracking-tight text-base text-slate-100',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <path
          d="M17.5 8.5A6.5 6.5 0 1 0 17.5 15.5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="15" cy="12" r="2" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: 'Grafana',
    displayText: 'Grafana',
    color: '#F97316',
    wordmarkClass: 'font-sans font-semibold tracking-tight text-base text-slate-100',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <path
          d="M4 17l4.5-5 3.5 3 4.5-6.5L20 11"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M4 19.5h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'Datadog',
    displayText: 'DATADOG',
    color: '#A855F7',
    wordmarkClass: 'font-display font-bold tracking-[0.12em] text-sm uppercase text-slate-100',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="3.5" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M7.5 14l2.5-4 2.5 3 2-5 2 6"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: 'PagerDuty',
    displayText: 'PagerDuty',
    color: '#22C55E',
    wordmarkClass: 'font-sans font-bold tracking-tight text-base text-slate-100',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <path
          d="M8 19V5h5a4 4 0 0 1 0 8H8"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="17.5" cy="17.5" r="2" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: 'Jenkins',
    displayText: 'Jenkins',
    color: '#EF4444',
    wordmarkClass: 'font-serif font-bold tracking-normal text-base text-slate-100',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M9 12.5l2 2 4.5-5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: 'Git',
    displayText: 'git',
    color: '#F05032',
    wordmarkClass: 'font-mono font-bold tracking-tight text-base lowercase text-slate-100',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <circle cx="7" cy="6" r="2" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="7" cy="18" r="2" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="17" cy="10" r="2" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M7 8v8M9 6.5c4 0 6 1 8 1.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

const HALF_TRACK = [...SKILLS_MARQUEE, ...SKILLS_MARQUEE];

export function SkillMarquee() {
  return (
    <div className="w-full overflow-hidden bg-transparent py-5">
      <div className="marquee-mask w-full overflow-hidden">
        <div className="marquee-track flex items-center">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1}
              className="flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16"
            >
              {HALF_TRACK.map((skill, idx) => (
                <div
                  key={`${copy}-${skill.name}-${idx}`}
                  className="group flex shrink-0 items-center gap-2 opacity-75 transition-opacity duration-200 hover:opacity-100"
                >
                  <span
                    className="transition-transform duration-200 group-hover:scale-110"
                    style={{ color: skill.color }}
                  >
                    {skill.icon}
                  </span>
                  <span className={skill.wordmarkClass}>{skill.displayText}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
