'use client';

import type { ComponentProps, ReactNode } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";

type MotionSectionProps = Omit<ComponentProps<typeof motion.section>, "ref">;

type Props = {
  children: ReactNode;
  index?: number;
} & MotionSectionProps;

export default function AnimatedSection({
  children,
  className,
  index = 0,
  ...rest
}: Props) {
  return (
    <motion.section
      className={clsx("section", className)}
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.12, ease: [0.25, 0.1, 0.25, 1] }}
      viewport={{ once: true, amount: 0.25 }}
      {...rest}
    >
      {children}
    </motion.section>
  );
}
