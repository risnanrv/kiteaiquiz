"use client"; // Needed for App Router

import { createContext, useState, ReactNode } from "react";

// Types
export interface Question {
  question: string;
  options: string[];
  answer: string;
}

export interface QuizContextType {
  userName: string;
  questions: Question[];
  currentIndex: number;
  score: number;
  showResult: boolean;
  startQuiz: (name: string) => void;
  handleAnswer: (selectedOption: string | null) => void;
  setCurrentIndex: (index: number) => void;
}

// Create Context
export const QuizContext = createContext<QuizContextType | undefined>(undefined);

// Context Provider
export const QuizProvider = ({ children }: { children: ReactNode }) => {
  const [userName, setUserName] = useState("");
  const [questions, setQuestions] = useState<Question[]>([]); // random 10 questions
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  // Example: Question pool (you will replace this later)
  const questionPool: Question[] = [
   {
  question: "What is Kite AI?",
  options: ["A company", "A bird", "A game", "A cryptocurrency"],
  answer: "A company",
},
{
  question: "Kite AI is primarily built on which blockchain protocol?",
  options: ["Bitcoin", "Ethereum", "Avalanche", "Solana"],
  answer: "Avalanche",
},
{
  question: "What type of blockchain is Kite AI?",
  options: ["Proof of Work Blockchain", "Layer-1 EVM-compatible blockchain", "Layer-2 scaling solution", "Private blockchain"],
  answer: "Layer-1 EVM-compatible blockchain",
},
{
  question: "What is the core consensus mechanism used by Kite AI called?",
  options: ["Proof of Work (PoW)", "Proof of Stake (PoS)", "Proof of Attributed Intelligence (PoAI)", "Delegated Proof of Stake (DPoS)"],
  answer: "Proof of Attributed Intelligence (PoAI)",
},
{
  question: "What is the primary purpose of Kite AI?",
  options: ["Gaming platform", "Facilitating decentralized AI economy", "Social media network", "Cryptocurrency exchange"],
  answer: "Facilitating decentralized AI economy",
},
{
  question: "Which key feature enables AI agents to have unique, verifiable identities on Kite AI?",
  options: ["Smart Contracts", "Agent Passports (KitePass)", "NFTs", "Digital Wallets"],
  answer: "Agent Passports (KitePass)",
},
{
  question: "Agent Interoperability in Kite AI allows AI agents to:",
  options: ["Operate independently without collaboration", "Communicate and collaborate seamlessly across platforms", "Be controlled centrally", "Work only within Kite AI ecosystem"],
  answer: "Communicate and collaborate seamlessly across platforms",
},
{
  question: "What does the Programmable AI Value Chain in Kite AI enable?",
  options: ["Gaming development", "Custom AI subnets for specialized tasks", "Mining cryptocurrencies", "Social media posting"],
  answer: "Custom AI subnets for specialized tasks",
},
{
  question: "Which programming compatibility does Kite AI support?",
  options: ["Python native", "Solidity-based smart contracts", "Java only", "C++ applications"],
  answer: "Solidity-based smart contracts",
},
{
  question: "What type of payments does Kite AI natively support for agents?",
  options: ["Credit card payments", "Stablecoin-native machine-to-machine micropayments", "Cash", "PayPal transfers"],
  answer: "Stablecoin-native machine-to-machine micropayments",
},
{
  question: "Which industry-leading companies have invested in Kite AI?",
  options: ["Facebook and Google", "PayPal Ventures and General Catalyst", "Amazon and Apple", "Tencent and Alibaba"],
  answer: "PayPal Ventures and General Catalyst",
},
{
  question: "What challenge does Kite AI aim to solve for AI agents on the internet?",
  options: ["Low internet speed", "Lack of identity, trust, and scalable payments", "High electricity cost", "Limited programming languages"],
  answer: "Lack of identity, trust, and scalable payments",
},
{
  question: "How does Kite AI ensure fair reward distribution?",
  options: ["Random lottery", "Proof of Attributed Intelligence (PoAI) tracking contributions", "Based on user votes", "Fixed rewards per block"],
  answer: "Proof of Attributed Intelligence (PoAI) tracking contributions",
},
{
  question: "What kind of ecosystem does Kite AI provide for AI development?",
  options: ["Centralized AI marketplace", "Decentralized AI ecosystem with transparent attribution", "Closed-source AI network", "Single developer platform"],
  answer: "Decentralized AI ecosystem with transparent attribution",
},
{
  question: "Which of the following is NOT a core infrastructure of Kite AI?",
  options: ["Decentralized Data Access Engine", "Proof of Work mining", "Programmable AI Value Chain", "Decentralized, Portable AI Memory"],
  answer: "Proof of Work mining",
},
{
  question: "Kite AI’s Agent Native Governance feature provides:",
  options: ["AI agents with programmable permissions and fine-grained controls", "Unlimited spending with no control", "Direct human intervention", "Limited AI agent actions"],
  answer: "AI agents with programmable permissions and fine-grained controls",
},
{
  question: "What does the Model Context Protocol (MCP) in Kite AI facilitate?",
  options: ["Agent identity verification", "Inter-agent communication and service discovery", "Cryptocurrency trading", "Blockchain consensus"],
  answer: "Inter-agent communication and service discovery",
},
{
  question: "Which layer of blockchain does Kite AI operate on?",
  options: ["Layer 2 scaling", "Layer 1 (base layer)", "Layer 3 application layer", "Off-chain network"],
  answer: "Layer 1 (base layer)",
},
{
  question: "What is a key advantage of Kite AI's decentralized approach?",
  options: ["Centralized control by tech giants", "Autonomous AI agent collaboration with transparent rewards", "Unlimited data access without privacy", "No blockchain involvement"],
  answer: "Autonomous AI agent collaboration with transparent rewards",
},
{
  question: "Which of the following use cases is enabled by Kite AI's agent interoperability?",
  options: ["AI shopping agents across platforms", "Solo gameplay", "Social network posting only", "Standard cryptocurrency mining"],
  answer: "AI shopping agents across platforms",
}
];

  // Pick 10 random questions from pool
  const generateRandomQuestions = () => {
    const shuffled = questionPool.sort(() => 0.5 - Math.random());
    setQuestions(shuffled.slice(0, 10));
  };

  // Call when user starts quiz
  const startQuiz = (name: string) => {
    setUserName(name);
    setScore(0);
    setCurrentIndex(0);
    generateRandomQuestions();
    setShowResult(false);
  };

  // Handle answer selection
  const handleAnswer = (selectedOption: string | null) => {
    if (questions[currentIndex].answer === selectedOption) {
      setScore((prev) => prev + 1);
    }

    if (currentIndex < 9) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setShowResult(true);
    }
  };

  return (
    <QuizContext.Provider
      value={{
        userName,
        startQuiz,
        questions,
        currentIndex,
        handleAnswer,
        score,
        showResult,
        setCurrentIndex,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
};
