"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Question } from "../context/QuizContext";
import { useState, useEffect } from "react";

interface QuizQuestionProps {
  question: Question;
  handleAnswer: (selectedOption: string) => void;
}

interface AnswerState {
  selected: string | null;
  isCorrect: boolean | null;
  showFeedback: boolean;
}

export default function QuizQuestion({ question, handleAnswer }: QuizQuestionProps) {
  const [answerState, setAnswerState] = useState<AnswerState>({
    selected: null,
    isCorrect: null,
    showFeedback: false,
  });

  // Reset state when question changes
  useEffect(() => {
    setAnswerState({
      selected: null,
      isCorrect: null,
      showFeedback: false,
    });
  }, [question.question]);

  const handleOptionClick = (option: string) => {
    if (answerState.selected) return; // Prevent multiple selections

    const isCorrect = question.answer === option;

    setAnswerState({
      selected: option,
      isCorrect,
      showFeedback: true,
    });

    // Show feedback for 1.5 seconds, then move to next question
    setTimeout(() => {
      handleAnswer(option);
    }, 1500);
  };

  const getOptionStyle = (option: string) => {
    if (!answerState.selected) {
      return "bg-white hover:bg-[#7b6359] hover:text-white text-kite-dark border-kite-beige-light hover:border-[#7b6359]";
    }

    if (option === answerState.selected) {
      return answerState.isCorrect
        ? "bg-[#22c55e] text-white border-[#22c55e]" // green for correct
        : "bg-[#ef4444] text-white border-[#ef4444]"; // red for wrong
    }

    if (option === question.answer && answerState.selected && !answerState.isCorrect) {
      return "bg-[#22c55e] text-white border-[#22c55e]"; // show correct answer if wrong selected
    }

    return "bg-gray-100 text-gray-500 border-gray-200";
  };

  const getOptionIcon = (option: string) => {
    if (!answerState.selected) return null;

    if (option === answerState.selected) {
      return answerState.isCorrect ? "✓" : "✕";
    }

    if (option === question.answer && answerState.selected && !answerState.isCorrect) {
      return "✓";
    }

    return null;
  };

  return (
    <motion.div
      className="bg-kite-beige rounded-2xl shadow-xl p-4 sm:p-6 lg:p-8 w-full max-w-2xl mx-auto border border-kite-beige-light "
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <motion.h2
        className="text-xl sm:text-2xl font-crimson font-bold mb-6 sm:mb-8 text-kite-dark text-center leading-relaxed px-2"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        {question.question}
      </motion.h2>

      <AnimatePresence>
        {answerState.showFeedback && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -20 }}
            transition={{ duration: 0.3 }}
            className={`text-center mb-6 font-dm-sans font-bold text-xl ${
              answerState.isCorrect ? "text-[#22c55e]" : "text-[#ef4444]"
            }`}
          >
            {answerState.isCorrect ? "Correct!" : "Wrong!"}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 gap-4">
        {question.options.map((option, index) => {
          const icon = getOptionIcon(option);
          const style = getOptionStyle(option);

          return (
            <motion.button
              key={option}
              onClick={() => handleOptionClick(option)}
              disabled={answerState.selected !== null}
              className={`${style} py-3 sm:py-4 px-4 sm:px-6 rounded-xl transition-all duration-300 ease-in-out font-dm-sans font-medium shadow-md border flex items-center gap-2 sm:gap-3 min-h-[56px] ${
                answerState.selected
                  ? "cursor-not-allowed"
                  : "cursor-pointer hover:scale-[1.02] hover:shadow-lg active:scale-[0.98]"
              }`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.1, duration: 0.4 }}
              whileHover={answerState.selected ? {} : { scale: 1.02, y: -2 }}
              whileTap={answerState.selected ? {} : { scale: 0.98 }}
            >
              {icon && (
                <motion.span
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                  className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-sm font-bold"
                >
                  {icon}
                </motion.span>
              )}
              <span className="flex-1 text-left">{option}</span>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}
