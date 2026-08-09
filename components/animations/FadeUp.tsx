"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { fadeUp } from "./variants";

type FadeUpProps = {
  children: ReactNode;
};

export default function FadeUp({
  children,
}: FadeUpProps) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      {children}
    </motion.div>
  );
}