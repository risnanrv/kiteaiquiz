"use client";

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface NameModalProps {
  isOpen: boolean;
  onSubmit: (name: string) => void;
  onClose: () => void; // Added for closing modal
}

export default function NameModal({ isOpen, onSubmit, onClose }: NameModalProps) {
  const [name, setName] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSubmit(name.trim());
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 bg-[#f6eee7] flex items-center justify-center z-50 p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="relative bg-[#fff8f1] rounded-2xl p-8 w-full max-w-md text-center shadow-2xl border border-[#e2d1c3]"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-[#3d2b27] hover:text-[#8a7469] transition-colors"
              aria-label="Close"
            >
              <X size={24} />
            </button>

            {/* Title */}
            <motion.h2
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-2xl font-crimson font-bold text-[#3d2b27] mb-2"
            >
              Enter Your Name
            </motion.h2>

            {/* Input + Button */}
            <form onSubmit={handleSubmit}>
              <motion.input
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-[#e2d1c3] bg-white text-[#3d2b27] placeholder-[#8a7469]/60 focus:outline-none focus:ring-2 focus:ring-[#8a7469] focus:border-transparent transition-all duration-300 mb-6 font-dm-sans"
                autoFocus
              />
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                type="submit"
                className="w-full bg-[#3d2b27] text-white py-3 rounded-xl hover:bg-[#8a7469] hover:scale-105 transition-all duration-300 ease-in-out font-dm-sans font-semibold shadow-lg hover:shadow-xl"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Start Quiz
              </motion.button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
