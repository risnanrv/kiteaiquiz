"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface BadgeProps {
  score: number;
}

export default function Badge({ score }: BadgeProps) {
  // Clamp score between 0 and 10
  const displayScore = Math.min(Math.max(score, 0), 10);

  // Image path based on score
  const mascotImage = `/score-${displayScore}.png`;

  return (
    <motion.div
      className="flex flex-col items-center justify-center text-center px-6 py-8 max-w-lg mx-auto"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >

      {/* Mascot Image */}
      <motion.div
        className="w-full max-w-xs mb-6"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4, duration: 0.6, ease: "easeOut" }}
      >
        <Image
          src={mascotImage}
          alt={`Kite Quiz Mascot - Score ${displayScore}`}
          width={300}
          height={300}
          className="mx-auto rounded-2xl shadow-xl"
        />
      </motion.div>

      
    </motion.div>
  );
}
