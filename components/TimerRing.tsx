"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface TimerRingProps {
  duration?: number;
  onTimeUp: () => void;
  resetKey?: number; // Key to reset timer when question changes
}

export default function TimerRing({ duration = 20, onTimeUp, resetKey = 0 }: TimerRingProps) {
  const [time, setTime] = useState(duration);
  const [showTimeUp, setShowTimeUp] = useState(false);
  const radius = 35;
  const stroke = 5;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;

  const [offset, setOffset] = useState(circumference);

  // Reset timer when resetKey changes (new question)
  useEffect(() => {
    setTime(duration);
    setOffset(circumference);
    setShowTimeUp(false);
  }, [resetKey, duration, circumference]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setShowTimeUp(true);
          // Show "Time's Up!" for 1 second before calling onTimeUp
          setTimeout(() => {
            onTimeUp();
          }, 1000);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [onTimeUp, resetKey]);

  useEffect(() => {
    const progress = circumference - (time / duration) * circumference;
    setOffset(progress);
  }, [time, circumference, duration]);

  const isUrgent = time <= 5;
  const strokeColor = isUrgent ? "#3d2b27" : "#8a7469";

  return (
    <div className="relative">
      <motion.svg 
        height={radius * 2} 
        width={radius * 2}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="drop-shadow-lg"
      >
        <circle
          stroke="#e9e1d8"
          fill="transparent"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
        <motion.circle
          stroke={strokeColor}
          fill="transparent"
          strokeWidth={stroke}
          strokeDasharray={circumference + " " + circumference}
          style={{ strokeDashoffset: offset }}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1, ease: "linear" }}
        />
        <motion.text
          x="50%"
          y="50%"
          textAnchor="middle"
          dy=".3em"
          className={`text-lg font-dm-sans font-bold fill-kite-dark ${isUrgent ? 'animate-pulse' : ''}`}
          animate={{ scale: isUrgent ? [1, 1.1, 1] : 1 }}
          transition={{ duration: 0.5, repeat: isUrgent ? Infinity : 0 }}
        >
          {time}
        </motion.text>
      </motion.svg>

      {/* "Time's Up!" overlay */}
      {showTimeUp && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className="absolute inset-0 flex items-center justify-center bg-wrong/20 rounded-full backdrop-blur-sm"
        >
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-wrong font-dm-sans font-bold text-sm"
          >
            Time&apos;s Up!
          </motion.span>
        </motion.div>
      )}
    </div>
  );
}
