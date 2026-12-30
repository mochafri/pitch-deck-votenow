import type { ComponentType, ReactNode } from 'react';

export type LightboxOpen = (src: string, title: string) => void;

export function Tag({
  children,
  tone = 'amber',
}: {
  children: ReactNode;
  tone?: 'amber' | 'cobalt' | 'secondary' | 'outline' | 'error';
}) {
  const tones = {
    amber: 'bg-accent-amber-soft text-light-primary border-light-primary',
    cobalt: 'bg-accent-cobalt-soft text-light-primary border-light-primary',
    secondary: 'bg-light-secondary text-light-on-secondary border-light-primary',
    outline: 'bg-light-surface-container text-light-primary border-light-primary',
    error: 'bg-light-error-container text-light-on-error-container border-light-primary',
  } as const;
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border font-label text-[11px] sm:text-xs font-semibold uppercase tracking-wide whitespace-nowrap leading-none ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

export function TemplateSlot({
  icon: Icon,
  title,
  subtitle,
  className = '',
}: {
  icon: ComponentType<{ className?: string }>;
  title: string;
  subtitle?: string;
  className?: string;
}) {
  return (
    <div
      className={`template-slot rounded-xl border-2 border-dashed border-light-primary flex flex-col items-center justify-center text-center gap-1 p-3 ${className}`}
    >
      <Icon className="w-5 h-5 text-light-secondary" />
      <span className="font-label text-xs font-semibold text-light-primary">{title}</span>
      {subtitle ? <span className="text-[11px] text-light-on-surface-variant">{subtitle}</span> : null}
    </div>
  );
}

export function Card({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`bg-light-surface-container-lowest border-2 border-light-primary rounded-xl card-offset-sm ${className}`}>
      {children}
    </div>
  );
}

export function SectionHeading({
  tag,
  title,
  note,
  tone = 'amber',
}: {
  tag: string;
  title: string;
  note: string;
  tone?: 'amber' | 'cobalt' | 'secondary' | 'outline' | 'error';
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 shrink-0">
      <div>
        <Tag tone={tone}>{tag}</Tag>
        <h2 className="font-headline text-2xl sm:text-[30px] sm:leading-[36px] font-extrabold tracking-[-0.02em] text-light-primary mt-2 text-balance">
          {title}
        </h2>
      </div>
      <p className="text-sm leading-relaxed text-light-on-surface-variant max-w-md text-pretty">{note}</p>
    </div>
  );
}
