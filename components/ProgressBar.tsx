"use client";

import { motion } from "framer-motion";

interface ProgressBarProps {
  current: number;
  total: number;
}

export default function ProgressBar({ current, total }: ProgressBarProps) {
  const progress = ((current + 1) / total) * 100;

  return (
    <motion.div
      className="w-full max-w-2xl mx-auto mb-6 px-2"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Progress Text */}
      <div className="flex justify-between text-sm text-kite-accent mb-2 font-dm-sans font-medium">
        <span>Question {current + 1} of {total}</span>
        <span>{Math.round(progress)}%</span>
      </div>

      {/* Modern segmented bar */}
      <div className="flex gap-2 h-3">
        {Array.from({ length: total }).map((_, index) => {
          const isCompleted = index < current;
          const isCurrent = index === current;

          return (
            <motion.div
              key={index}
              className={`flex-1 rounded-full relative overflow-hidden bg-gradient-to-r from-[#3d2b27] to-[#8a7469] ${
                isCompleted
                  ? "bg-gradient-to-r from-[#3d2b27] to-[#8a7469]"
                  : "bg-kite-beige-light"
              }`}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: isCompleted || isCurrent ? 1 : 0.5 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              {/* Shimmer animation for current question */}
              {isCurrent && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                  animate={{ x: ["-100%", "100%"] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
                />
              )}
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
