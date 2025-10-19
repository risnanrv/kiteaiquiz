"use client";

import { useContext, useEffect } from "react";
import { motion } from "framer-motion";
import { QuizContext } from "../../context/QuizContext";
import QuizQuestion from "../../components/QuizQuestion";
import TimerRing from "../../components/TimerRing";
import ProgressBar from "../../components/ProgressBar";
import { useRouter } from "next/navigation";

export default function QuizPage() {
  const context = useContext(QuizContext);
  const router = useRouter();

  if (!context) {
    throw new Error('QuizPage component must be used within QuizProvider');
  }

  const {
    questions,
    currentIndex,
    handleAnswer,
    userName,
    showResult,
  } = context;

  // If no userName, redirect to home
  useEffect(() => {
    if (!userName) router.push("/");
  }, [userName, router]);

  // If showResult is true, redirect to result page
  useEffect(() => {
    if (showResult) {
      router.push("/result");
    }
  }, [showResult, router]);

  const handleTimeUp = () => {
    handleAnswer(null); // Consider unanswered as wrong
  };

  if (!questions || questions.length === 0) {
    return (
      <motion.div 
        className="min-h-screen flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-kite-accent border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-kite-dark font-dm-sans">Loading questions...</p>
        </div>
      </motion.div>
    );
  }

  if (showResult) {
    return (
      <motion.div 
        className="min-h-screen flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center">
          <motion.div
            className="text-2xl font-crimson font-bold text-kite-dark mb-4"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            Loading your brilliance...
          </motion.div>
          <div className="w-8 h-8 border-4 border-kite-accent border-t-transparent rounded-full animate-spin mx-auto"></div>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      {/* Timer at the top */}
      <div className="flex justify-center mb-6">
        <TimerRing 
          duration={20} 
          onTimeUp={handleTimeUp} 
          resetKey={currentIndex} // Reset timer for each new question
        />
      </div>
      
      {/* Compact Progress Bar */}
      <div className="w-full max-w-2xl mx-auto mb-8">
        <div className="flex justify-between text-sm text-kite-accent mb-2 font-dm-sans font-medium">
          <span>Question {currentIndex + 1} of 10</span>
          <span>{Math.round(((currentIndex + 1) / 10) * 100)}%</span>
        </div>
        <div className="w-full bg-kite-beige-light rounded-full h-2 shadow-inner">
          <motion.div
            className="bg-[#3d2b27] h-2 rounded-full shadow-sm"
            initial={{ width: 0 }}
            animate={{ width: `${((currentIndex + 1) / 10) * 100}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        </div>
      </div>
      
      <div className="relative w-full max-w-4xl">
        {/* Question card */}
        <QuizQuestion
          question={questions[currentIndex]}
          handleAnswer={handleAnswer}
        />
      </div>
    </div>
  );
}
