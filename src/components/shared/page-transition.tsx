"use client";

import { motion } from "framer-motion";
import { pageTransitionVariants } from "@/lib/animations";
import { cn } from "@/lib/utils";

export function PageTransition({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={pageTransitionVariants}
      initial="hidden"
      animate="visible"
      className={cn("min-w-0", className)}
    >
      {children}
    </motion.div>
  );
}
