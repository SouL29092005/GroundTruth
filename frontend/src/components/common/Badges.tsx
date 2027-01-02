import {
  AlertTriangle,
  Construction,
  Droplets,
  Lightbulb,
  Trash2,
  Waves,
  Sparkles,
} from "lucide-react";
import {
  ASSIGNMENT_STATUS_META,
  CATEGORY_META,
  PRIORITY_META,
  STATUS_META,
} from "@/utils/constants";
import { cn } from "@/utils/cn";
import type {
  AssignmentStatus,
  IncidentStatus,
  IssueCategory,
  PriorityLevel,
} from "@/types";

export function CategoryIcon({
  category,
  className = "w-3.5 h-3.5",
}: {
  category: IssueCategory;
  className?: string;
}) {
  switch (category) {
    case "pothole":
      return <AlertTriangle className={className} />;
    case "water_leakage":
      return <Droplets className={className} />;
    case "streetlight":
      return <Lightbulb className={className} />;
    case "garbage":
      return <Trash2 className={className} />;
    case "drainage":
      return <Waves className={className} />;
    case "public_infrastructure":
      return <Construction className={className} />;
  }
}

export function CategoryBadge({
  category,
  short = true,
  className,
}: {
  category: IssueCategory;
  short?: boolean;
  className?: string;
}) {
  const meta = CATEGORY_META[category];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[11px] font-medium whitespace-nowrap",
        className,
      )}
      style={{
        color: meta.color,
        backgroundColor: meta.bgTint,
        borderColor: meta.borderTint,
      }}
    >
      <CategoryIcon category={category} className="h-3 w-3 shrink-0" />
      <span>{short ? meta.shortLabel : meta.label}</span>
    </span>
  );
}

export function PriorityBadge({
  priority,
  className,
}: {
  priority: PriorityLevel;
  className?: string;
}) {
  const meta = PRIORITY_META[priority];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide whitespace-nowrap",
        className,
      )}
      style={{
        color: meta.color,
        backgroundColor: meta.bgTint,
        borderColor: meta.borderTint,
      }}
    >
      <span
        className="h-1.5 w-1.5 rounded-full shrink-0"
        style={{ backgroundColor: meta.color }}
      />
      {meta.label}
    </span>
  );
}

export function StatusBadge({
  status,
  className,
}: {
  status: IncidentStatus;
  className?: string;
}) {
  const meta = STATUS_META[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap",
        className,
      )}
      style={{
        color: meta.color,
        backgroundColor: meta.bgTint,
        borderColor: meta.borderTint,
      }}
    >
      <span
        className="h-1.5 w-1.5 rounded-full shrink-0"
        style={{ backgroundColor: meta.color }}
      />
      {meta.label}
    </span>
  );
}

export function AssignmentStatusBadge({
  status,
  className,
}: {
  status: AssignmentStatus;
  className?: string;
}) {
  const meta = ASSIGNMENT_STATUS_META[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap",
        className,
      )}
      style={{
        color: meta.color,
        backgroundColor: meta.bgTint,
        borderColor: meta.borderTint,
      }}
    >
      {meta.label}
    </span>
  );
}

export function SimulatedTag({
  label = "Simulated Demo Data",
}: {
  label?: string;
}) {
  return (
    <span className="inline-flex items-center gap-1 rounded-md border border-violet-400/30 bg-violet-500/12 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-violet-300">
      <Sparkles className="h-3 w-3" />
      {label}
    </span>
  );
}
