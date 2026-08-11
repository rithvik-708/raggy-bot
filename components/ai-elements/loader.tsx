"use client";

import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

export type LoaderProps = HTMLAttributes<HTMLDivElement>;

export function Loader({ className, children, ...props }: LoaderProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-2 text-muted-foreground text-sm py-2 px-1",
        className
      )}
      {...props}
    >
      <Spinner className="size-4 animate-spin" />
      <span>{children ?? "Thinking..."}</span>
    </div>
  );
}
