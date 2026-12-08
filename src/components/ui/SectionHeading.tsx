import { cn } from "@/lib/cn";

export function SectionHeading({ id, title, lead, className }: { id: string; title: string; lead?: string; className?: string }) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <span aria-hidden="true" className="mb-6 block h-0.5 w-12 bg-gold" />
      <h2 id={id} className="font-display text-4xl text-ink sm:text-5xl">
        {title}
      </h2>
      {lead && <p className="mt-5 text-lg text-muted">{lead}</p>}
    </div>
  );
}
