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
  options: ["A blockchain for AI", "A social media platform", "An AI chatbot", "A gaming console"],
  answer: "A blockchain for AI",
},

{
  question: "What consensus mechanism does Kite AI use?",
  options: ["Proof of Work", "Proof of Stake", "Proof of Attributed Intelligence (PoAI)", "Delegated Proof of Stake"],
  answer: "Proof of Attributed Intelligence (PoAI)",
},

{
  question: "Kite AI is built on which type of blockchain?",
  options: ["Bitcoin", "EVM-compatible Layer 1", "Private blockchain", "Sidechain"],
  answer: "EVM-compatible Layer 1",
},

{
  question: "What problem does Kite AI primarily aim to solve?",
  options: ["Decentralized identity for humans", "Centralized AI control", "Autonomous AI agent economy", "Crypto trading"],
  answer: "Autonomous AI agent economy",
},

{
  question: "What is the name of the unique agent identity system in Kite AI?",
  options: ["Agent Pass", "KitePass", "AI ID", "Crypto Passport"],
  answer: "KitePass",
},

{
  question: "Which blockchain network is Kite AI integrated with for scalability?",
  options: ["Ethereum Mainnet", "Avalanche", "Binance Smart Chain", "Solana"],
  answer: "Avalanche",
},

{
  question: "What kind of payments does Kite AI support?",
  options: ["Fiat payments", "Programmable stablecoin payments", "Credit card payments", "In-game currency payments"],
  answer: "Programmable stablecoin payments",
},

{
  question: "How does Kite AI reward contributors?",
  options: ["Random lottery", "Proof of Work mining", "Proof of Attributed Intelligence consensus", "Centralized decisions"],
  answer: "Proof of Attributed Intelligence consensus",
},

{
  question: "Which type of ecosystem architecture does Kite AI support?",
  options: ["Monolithic application", "Composable AI subnets", "Closed-source platform", "Single agent setup"],
  answer: "Composable AI subnets",
},

{
  question: "What feature ensures trust and reputation in Kite AI?",
  options: ["Anonymous agents", "Provable lineage linked to owner reputation", "No identity system", "Random reputations"],
  answer: "Provable lineage linked to owner reputation",
},

{
  question: "What kind of microtransaction fees does Kite AI offer?",
  options: ["High", "Zero", "Near-zero, often under $0.000001", "Variable and expensive"],
  answer: "Near-zero, often under $0.000001",
},

{
  question: "Kite AI was developed to serve which economy?",
  options: ["Centralized financial economy", "Human internet economy", "Agentic autonomous economy", "Gaming economy"],
  answer: "Agentic autonomous economy",
},

{
  question: "What enables autonomous AI agents to transact in Kite AI?",
  options: ["Human manual approval", "Native agent identities and programmable governance", "Bank account connections", "Third-party intermediaries"],
  answer: "Native agent identities and programmable governance",
},

{
  question: "Which of these is NOT a core component of Kite AI's infrastructure?",
  options: ["Proof of Attributed Intelligence", "Decentralized Data Access Engine", "AI-based DNA sequence analysis", "Decentralized AI Memory"],
  answer: "AI-based DNA sequence analysis",
},

{
  question: "Kite AI’s token is named?",
  options: ["KITE", "AIcoin", "AgentToken", "CryptoKite"],
  answer: "KITE",
},

{
  question: "What is the purpose of Kite AI's Decentralized AI Memory?",
  options: ["Store human documents", "Manage training history and ensure ownership provenance", "Track cryptocurrency prices", "Host social media posts"],
  answer: "Manage training history and ensure ownership provenance",
},

{
  question: "Which feature allows agents to have permissions and controlled actions?",
  options: ["Open access", "Agent Native Governance with programmable permissions", "Manual supervision only", "No controls"],
  answer: "Agent Native Governance with programmable permissions",
},

{
  question: "What type of applications can developers build on Kite AI?",
  options: ["Only games", "AI-native decentralized applications", "Traditional websites", "Standalone desktop apps"],
  answer: "AI-native decentralized applications",
},

{
  question: "The PoAI consensus mechanism certifies contributions related to?",
  options: ["Mining power", "Data, models, and agent outputs", "Voting rights", "Hardware ownership"],
  answer: "Data, models, and agent outputs",
},

{
  question: "Which infrastructural feature allows Kite AI to handle billions of agent interactions?",
  options: ["Low scalability", "Decentralized Portable AI Memory", "Central server", "No-memory agents"],
  answer: "Decentralized Portable AI Memory",
},

{
  question: "Kite AI’s ecosystem supports trading among?",
  options: ["Only humans", "Only fiat currency", "Autonomous agents and data providers", "Gaming avatars"],
  answer: "Autonomous agents and data providers",
},

{
  question: "Which company is NOT listed as an investor or backer of Kite AI?",
  options: ["PayPal Ventures", "Samsung Next", "General Catalyst", "Tesla"],
  answer: "Tesla",
},

{
  question: "What is the relation between Kite AI and Avalanche?",
  options: ["It competes with Avalanche", "Runs as a Layer 2 on Avalanche", "Built as Layer 1 on Avalanche", "Unrelated blockchains"],
  answer: "Built as Layer 1 on Avalanche",
},

{
  question: "How does Kite AI facilitate multi-agent workflows?",
  options: ["By manual coordination", "Through programmable AI Value Chain", "No multi-agent support", "Through central server instructions"],
  answer: "Through programmable AI Value Chain",
},

{
  question: "Which capability best describes Kite AI's payment system?",
  options: ["Slow and costly", "Instant and near-zero fee micropayments", "Restricted to large transactions", "Dependent on third parties"],
  answer: "Instant and near-zero fee micropayments",
},

{
  question: "What role do developers have in Kite AI?",
  options: ["Model builders and agent creators", "Only investors", "Miners", "Marketers"],
  answer: "Model builders and agent creators",
},

{
  question: "Kite AI addresses challenges related to?",
  options: ["AI scalability and attribution", "Social media growth", "Traditional banking security", "Video streaming"],
  answer: "AI scalability and attribution",
},

{
  question: "What allows agents in Kite AI to interact without repeated sign-ups?",
  options: ["No identity system", "Agent Native Identity (KitePass)", "Manual approvals", "Password sharing"],
  answer: "Agent Native Identity (KitePass)",
},

{
  question: "Which is a key benefit of Kite AI's modular architecture?",
  options: ["Rigid platform", "Developers can use components independently or combined", "Single use-case only", "No developer flexibility"],
  answer: "Developers can use components independently or combined",
},

{
  question: "How does Kite AI ensure AI development isn't centralized?",
  options: ["PoAI consensus fosters fair decentralization", "By holding private keys centrally", "No decentralization", "By restricting access"],
  answer: "PoAI consensus fosters fair decentralization",
},

{
  question: "Which language ecosystem is Kite AI compatible with?",
  options: ["Bitcoin Script", "Ethereum's EVM", "Hyperledger", "Corda"],
  answer: "Ethereum's EVM",
},

{
  question: "What kind of marketplace does Kite AI provide?",
  options: ["Centralized app store", "Decentralized agent and API marketplace", "Physical goods marketplace", "No marketplace"],
  answer: "Decentralized agent and API marketplace",
},

{
  question: "What is one of Kite AI’s goals for the future internet?",
  options: ["Human-centric only", "Autonomous internet with AI agents", "Offline networks", "Manual-only control"],
  answer: "Autonomous internet with AI agents",
},

{
  question: "Which of these is NOT part of the Kite AI modular stack?",
  options: ["Base Layer with PoAI", "Developer Tools", "AI-powered video games", "Application Ecosystem"],
  answer: "AI-powered video games",
},

{
  question: "What ensures the provenance and ownership of AI models in Kite AI?",
  options: ["Central registry", "Decentralized AI Memory", "Untracked ownership", "Anonymous contributions"],
  answer: "Decentralized AI Memory",
},

{
  question: "How does Kite AI help data providers?",
  options: ["Monopolize data", "Retain ownership and get rewarded fairly", "Lose control of data", "No access to data"],
  answer: "Retain ownership and get rewarded fairly",
},

{
  question: "What type of economy is Kite AI building toward?",
  options: ["Machine-to-machine autonomous economy", "Traditional fiat economy", "Manual labor economy", "Share economy"],
  answer: "Machine-to-machine autonomous economy",
},

{
  question: "Which of these is an example of an AI agent task enabled by Kite AI?",
  options: ["Executing autonomous shopping", "Playing video games", "Bitcoin mining", "Manual coding"],
  answer: "Executing autonomous shopping",
},

{
  question: "Why is Proof of Attributed Intelligence important?",
  options: ["Tracks AI contributor value fairly", "Replaces all mining", "Was created for Bitcoin", "It doesn't have a use"],
  answer: "Tracks AI contributor value fairly",
},

{
  question: "What is the fee structure intended for Kite AI transactions?",
  options: ["High fees to secure the network", "Near zero fees for micropayments", "Fixed large fees", "No fees at all"],
  answer: "Near zero fees for micropayments",
},

{
  question: "How does Kite AI support interoperability?",
  options: ["Single chain only", "Multichain base with Avalanche and others", "Restricted to one platform", "No interoperability"],
  answer: "Multichain base with Avalanche and others",
},

{
  question: "Kite AI’s agent identities are designed to be?",
  options: ["Temporary and anonymous", "Portably verifiable and linked to reputation", "Usernames only", "Random hashes"],
  answer: "Portably verifiable and linked to reputation",
},

{
  question: "Which area is NOT a focus of Kite AI?",
  options: ["AI at scale", "Decentralized governance", "Gaming platform", "Transparent AI value attribution"],
  answer: "Gaming platform",
},

{
  question: "Who leads the development of Kite AI?",
  options: ["Former AI and blockchain experts from Uber, Databricks, Salesforce", "An anonymous team", "Only new developers", "Gaming company"],
  answer: "Former AI and blockchain experts from Uber, Databricks, Salesforce",
},

{
  question: "Kite AI’s programmable governance allows?",
  options: ["Manual control only", "Fine-grained authorization for agents", "No governance", "Unlimited permissions"],
  answer: "Fine-grained authorization for agents",
},

{
  question: "Which is NOT a contributor rewarded by PoAI?",
  options: ["Data providers", "Model trainers", "External investors", "Agent developers"],
  answer: "External investors",
},

{
  question: "How many agent interactions has Kite AI processed on testnet?",
  options: ["Less than 100,000", "More than 1 billion", "Exactly 1 million", "No testnet interactions"],
  answer: "More than 1 billion",
},

{
  question: "Kite AI’s architecture is designed to be?",
  options: ["Monolithic", "Modular and flexible", "Closed-off", "Rigged for one purpose"],
  answer: "Modular and flexible",
},

{
  question: "What does the decentralized data access engine do?",
  options: ["Centralizes data", "Protects privacy and secures ownership", "Deletes data", "Anonymizes all users"],
  answer: "Protects privacy and secures ownership",
},

{
  question: "What programming environment is Kite AI compatible with?",
  options: ["Ethereum-compatible smart contracts", "Bitcoin script only", "Closed proprietary scripts", "No programming support"],
  answer: "Ethereum-compatible smart contracts",
},

{
  question: "What kind of agents does Kite AI serve?",
  options: ["Autonomous AI agents", "Human agents only", "Only chatbots", "Only gaming bots"],
  answer: "Autonomous AI agents",
},

{
  question: "What is a key advantage of Kite AI’s payment system over traditional methods?",
  options: ["Slow settlement", "Instant, programmable, low-cost machine-to-machine payments", "Only for fiat currency", "Manual approval required"],
  answer: "Instant, programmable, low-cost machine-to-machine payments",
},

{
  question: "How does Kite AI help prevent exploitation in AI workflows?",
  options: ["Hidden centralization", "Transparent attribution and fair rewards via PoAI", "No reward system", "Manual distribution only"],
  answer: "Transparent attribution and fair rewards via PoAI",
},

{
  question: "What programming tools does Kite AI provide?",
  options: ["SDKs and APIs for developers", "No developer tools", "Only closed apps", "Manual scripts"],
  answer: "SDKs and APIs for developers",
},

{
  question: "Which is NOT a reward source tracked in Kite AI?",
  options: ["Data contribution", "Model training", "Agent output", "Social media posts"],
  answer: "Social media posts",
},

{
  question: "Kite AI’s ecosystem aims to benefit all participants by?",
  options: ["Centralizing all control", "Fairly distributing value based on proven contributions", "Eliminating AI agents", "Restricting payments"],
  answer: "Fairly distributing value based on proven contributions",
},

{
  question: "What kind of fees can you expect when paying agents on Kite AI?",
  options: ["High fees", "Near zero fees", "Fixed middleman fees", "Variable and slow"],
  answer: "Near zero fees",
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
