"use client";

import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/Button";

export function FormSuccess({
  title,
  body,
  againLabel,
  onAgain,
  children,
}: {
  title: string;
  body: string;
  againLabel: string;
  onAgain: () => void;
  children?: React.ReactNode;
}) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    headingRef.current?.focus();
  }, []);
  return (
    <motion.div
      role="status"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-start gap-6 rounded-3xl border border-line bg-surface p-8 shadow-soft sm:p-12"
    >
      <CheckCircle2 aria-hidden className="size-10 text-primary-ink" strokeWidth={1.5} />
      <h2 ref={headingRef} tabIndex={-1} className="display-md outline-none">
        {title}
      </h2>
      <p className="lede">{body}</p>
      {children}
      <Button variant="outline" onClick={onAgain}>
        {againLabel}
      </Button>
    </motion.div>
  );
}
