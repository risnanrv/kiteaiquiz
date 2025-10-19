"use client";

import { useContext, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { QuizContext } from "../../context/QuizContext";
import { useRouter } from "next/navigation";
import Badge from "../../components/Badge";
import Confetti from "react-confetti";
import { useWindowSize } from "react-use"; // optional for dynamic sizing
import Image from "next/image";

export default function ResultPage() {
  const context = useContext(QuizContext);
  const router = useRouter();
  const { width, height } = useWindowSize(); // for confetti

  const [showConfetti, setShowConfetti] = useState(false);

  if (!context) {
    throw new Error("ResultPage component must be used within QuizProvider");
  }

  const { userName, score, setCurrentIndex, startQuiz } = context;

  // Redirect to home if userName is missing
  useEffect(() => {
    if (!userName) router.push("/");
    else setShowConfetti(true); // show confetti when page loads

    const timer = setTimeout(() => setShowConfetti(false), 5000); // stop confetti after 5s
    return () => clearTimeout(timer);
  }, [userName, router]);

  const handlePlayAgain = () => {
    setCurrentIndex(0);
    startQuiz(userName);
    router.push("/quiz");
  };

  const handleShare = async () => {
    const text = `I just scored ${score}/10 on Kite Quiz 🪁 — can you beat me?`;
    if (navigator.share) {
      try {
        await navigator.share({ text });
      } catch {
        try {
          await navigator.clipboard.writeText(text);
          alert("Result copied to clipboard!");
        } catch {
          alert("Unable to share or copy. Please try again.");
        }
      }
    } else {
      try {
        await navigator.clipboard.writeText(text);
        alert("Result copied to clipboard!");
      } catch {
        alert("Unable to copy to clipboard. Please try again.");
      }
    }
  };

  return (
    <motion.div
      className="min-h-screen flex flex-col items-center justify-center p-4 bg-[#f4efe7]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {showConfetti && (
        <Confetti
          width={width}
          height={height}
          recycle={false}
          numberOfPieces={250}
          gravity={0.3}
          colors={["#3d2b27", "#8a7469", "#f4efe7"]}
        />
      )}

      <motion.div
        className="text-center max-w-2xl"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        <motion.h1
          className="text-4xl md:text-5xl font-crimson font-bold mb-4 text-[#3d2b27]"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          Well Done, {userName}!
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <Image
            src={`/score-${score}.png`}
            alt="Kite Mascot Badge"
            width={256}
            height={256}
            className="w-64 h-64 mx-auto mb-6"
            priority
          />
        </motion.div>

        

        <motion.div
          className="flex flex-col sm:flex-row gap-4 mt-4 justify-center items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <motion.button
            onClick={handlePlayAgain}
            className="bg-[#3d2b27] text-white py-3 px-6 rounded-xl hover:scale-105 transition-all duration-300 ease-in-out font-dm-sans font-semibold shadow-lg hover:shadow-xl"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Play Again
          </motion.button>
          <motion.button
            onClick={handleShare}
            className="bg-white text-[#3d2b27] py-3 px-6 rounded-xl hover:bg-[#f4efe7] hover:scale-105 transition-all duration-300 ease-in-out font-dm-sans font-semibold shadow-lg hover:shadow-xl border-2 border-[#3d2b27]"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Share Result
          </motion.button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
