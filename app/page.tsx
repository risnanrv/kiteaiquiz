"use client";

import { useState, useContext } from "react";
import { QuizContext } from "../context/QuizContext";
import NameModal from "../components/NameModel";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const context = useContext(QuizContext);
  const [modalOpen, setModalOpen] = useState(false);
  const router = useRouter();

  if (!context) {
    throw new Error("Home component must be used within QuizProvider");
  }

  const { startQuiz } = context;

  const handleStart = (name: string) => {
    startQuiz(name);
    router.push("/quiz");
  };

  function handleNameSubmit(name: string): void {
    handleStart(name);
  }

  return (
    <div className="flex flex-col min-h-screen px-4">
      {/* ✅ Navbar */}
      <nav className="w-full flex items-center justify-between py-4 sm:py-6 px-2 sm:px-6">
        {/* Left - Logo */}
        <div className="flex items-center gap-3">
          <Image
            src="/kitelogo.png"
            alt="Kite AI Logo"
            width={80}
            height={80}
            className="w-43 h-15"
          />
          {/* <h1 className="text-2xl sm:text-3xl font-crimson font-bold text-kite-dark">
            Kite AI
          </h1> */}
        </div>

        {/* Right - Profile */}
        <Link
          href="https://x.com/thekaizencoder"
          target="_blank"
          className="flex items-center gap-2 sm:gap-3 cursor-pointer"
        >
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden border-2 border-kite-beige-light shadow-md hover:scale-105 transition-all duration-300">
            <Image
              src="/kaizen.jpg"
              alt="Kaizen Profile"
              width={48}
              height={48}
              className="object-cover w-full h-full"
            />
          </div>
          <span className="font-dm-sans font-semibold text-kite-dark text-lg hover:underline">
            Kaizen
          </span>
        </Link>
      </nav>

      {/* ✅ Hero Section */}
      <div className="flex flex-col items-center justify-center flex-grow text-center mt-12 sm:mt-20">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <motion.h1
            className="text-5xl sm:text-6xl md:text-7xl font-crimson font-bold mb-6 text-kite-dark"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
          >
            Kite AI Quiz
          </motion.h1>

          <motion.p
            className="text-lg sm:text-xl md:text-xl text-kite-accent mb-12 font-dm-sans font-medium max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
           How well do you really know Kite AI?<br/>Take the quiz and test how well you understand Kite AI.
          </motion.p>

          <motion.button
            className="bg-[#3d2b27] text-white px-8 py-4 rounded-xl font-dm-sans font-semibold text-lg hover:bg-kite-dark hover:scale-105 transition-all duration-300 ease-in-out shadow-xl hover:shadow-2xl"
            onClick={() => setModalOpen(true)}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Start Quiz
          </motion.button>
        </motion.div>
      </div>

      {/* ✅ Name Modal */}
<NameModal 
  isOpen={modalOpen} 
  onSubmit={handleNameSubmit} 
  onClose={() => setModalOpen(false)} 
/>
    </div>
  );
}
