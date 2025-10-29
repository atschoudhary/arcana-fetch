import { type ComponentType, type ReactNode, type SVGProps } from "react";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
  icon?: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
  actions?: ReactNode;
  className?: string;
}

const EmptyState = ({ icon: Icon, title, description, actions, className }: EmptyStateProps) => {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center space-y-4 rounded-xl border border-dashed border-border/60 bg-card/40 p-10 backdrop-blur-sm",
        className
      )}
      role="status"
      aria-live="polite"
    >
      {Icon ? <Icon className="h-12 w-12 text-muted-foreground" aria-hidden="true" /> : null}
      <div className="space-y-2">
        <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
        <p className="max-w-md text-sm text-muted-foreground">{description}</p>
      </div>
      {actions ? <div className="flex flex-wrap items-center justify-center gap-3">{actions}</div> : null}
    </div>
  );
};

export { EmptyState };
