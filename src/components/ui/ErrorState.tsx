import { CircleAlert, PackageOpen } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

interface StateProps {
  title: string;
  body?: string;
  action?: ReactNode;
  tone?: "error" | "empty";
  className?: string;
}

/** Calm, on-brand message for errors and empty results. */
export function ErrorState({ title, body, action, tone = "error", className }: StateProps) {
  const Icon = tone === "error" ? CircleAlert : PackageOpen;
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={cn(
        "mx-auto flex max-w-lg flex-col items-center gap-5 rounded-3xl border border-line bg-surface px-8 py-14 text-center shadow-soft",
        className,
      )}
    >
      <Icon aria-hidden className="size-8 text-pepper" strokeWidth={1.5} />
      <h2 className="display-md text-[1.9rem]!">{title}</h2>
      {body && <p className="text-foreground-muted leading-relaxed">{body}</p>}
      {action}
    </div>
  );
}

export function EmptyState(props: Omit<StateProps, "tone">) {
  return <ErrorState tone="empty" {...props} />;
}
