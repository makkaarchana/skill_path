import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/app/components/ui/button";
import { Card } from "@/app/components/ui/card";
import { Progress } from "@/app/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/app/components/ui/radio-group";
import { Label } from "@/app/components/ui/label";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface QuizAnswer {
  questionId: string;
  answer: string;
}

export function QuizPage() {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState("");

  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;

  const handleNext = () => {
    if (!selectedAnswer) return;

    const newAnswers = [
      ...answers.filter((a) => a.questionId !== quizQuestions[currentQuestion].id),
      { questionId: quizQuestions[currentQuestion].id, answer: selectedAnswer },
    ];
    setAnswers(newAnswers);

    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      const nextAnswer = newAnswers.find(
        (a) => a.questionId === quizQuestions[currentQuestion + 1].id
      );
      setSelectedAnswer(nextAnswer?.answer || "");
    } else {
      // Quiz completed - generate results
      localStorage.setItem("quizAnswers", JSON.stringify(newAnswers));
      navigate("/dashboard");
    }
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      const prevAnswer = answers.find(
        (a) => a.questionId === quizQuestions[currentQuestion - 1].id
      );
      setSelectedAnswer(prevAnswer?.answer || "");
    }
  };

  const question = quizQuestions[currentQuestion];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 py-12">
      <div className="container max-w-3xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Skill Discovery Quiz</h1>
          <p className="text-muted-foreground">
            Question {currentQuestion + 1} of {quizQuestions.length}
          </p>
          <Progress value={progress} className="mt-4" />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="p-8">
              <h2 className="text-2xl font-semibold mb-6">{question.question}</h2>
              <RadioGroup value={selectedAnswer} onValueChange={setSelectedAnswer}>
                <div className="space-y-4">
                  {question.options.map((option) => (
                    <div
                      key={option.value}
                      className="flex items-start space-x-3 p-4 rounded-lg border hover:bg-accent transition-colors cursor-pointer"
                      onClick={() => setSelectedAnswer(option.value)}
                    >
                      <RadioGroupItem value={option.value} id={option.value} />
                      <Label htmlFor={option.value} className="flex-1 cursor-pointer">
                        <div className="font-medium mb-1">{option.label}</div>
                        <div className="text-sm text-muted-foreground">
                          {option.description}
                        </div>
                      </Label>
                    </div>
                  ))}
                </div>
              </RadioGroup>
            </Card>
          </motion.div>
        </AnimatePresence>

        <div className="flex justify-between mt-8">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={currentQuestion === 0}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <Button onClick={handleNext} disabled={!selectedAnswer}>
            {currentQuestion === quizQuestions.length - 1 ? (
              "View Results"
            ) : (
              <>
                Next
                <ArrowRight className="ml-2 h-4 w-4" />
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}

const quizQuestions = [
  {
    id: "interest",
    question: "What type of work excites you the most?",
    options: [
      {
        value: "building",
        label: "Building & Creating",
        description: "I love bringing ideas to life through code and design",
      },
      {
        value: "analyzing",
        label: "Analyzing & Solving",
        description: "I enjoy working with data and solving complex problems",
      },
      {
        value: "protecting",
        label: "Protecting & Securing",
        description: "I'm interested in cybersecurity and ethical hacking",
      },
      {
        value: "designing",
        label: "Designing & User Experience",
        description: "I focus on how things look and how users interact with them",
      },
    ],
  },
  {
    id: "experience",
    question: "What's your current programming experience?",
    options: [
      {
        value: "none",
        label: "Complete Beginner",
        description: "I've never written code before",
      },
      {
        value: "basic",
        label: "Basic Knowledge",
        description: "I know some HTML/CSS or basic scripting",
      },
      {
        value: "intermediate",
        label: "Intermediate",
        description: "I can build simple projects on my own",
      },
      {
        value: "advanced",
        label: "Advanced",
        description: "I have professional experience or completed projects",
      },
    ],
  },
  {
    id: "goal",
    question: "What's your primary learning goal?",
    options: [
      {
        value: "job",
        label: "Get a Job",
        description: "I want to become job-ready as quickly as possible",
      },
      {
        value: "career-change",
        label: "Career Change",
        description: "I'm switching careers and need a complete roadmap",
      },
      {
        value: "upskill",
        label: "Upskill",
        description: "I want to add new skills to advance in my current role",
      },
      {
        value: "passion",
        label: "Personal Passion",
        description: "I'm learning for fun and personal projects",
      },
    ],
  },
  {
    id: "commitment",
    question: "How much time can you dedicate to learning?",
    options: [
      {
        value: "5-10",
        label: "5-10 hours/week",
        description: "I have limited time due to work/studies",
      },
      {
        value: "10-20",
        label: "10-20 hours/week",
        description: "I can commit several hours daily",
      },
      {
        value: "20-40",
        label: "20-40 hours/week",
        description: "I'm doing this part-time alongside other commitments",
      },
      {
        value: "40+",
        label: "40+ hours/week",
        description: "I'm fully dedicated and can learn full-time",
      },
    ],
  },
  {
    id: "preference",
    question: "Which work style appeals to you?",
    options: [
      {
        value: "visual",
        label: "Visual & Creative",
        description: "I prefer working on things people can see and interact with",
      },
      {
        value: "logical",
        label: "Logical & Analytical",
        description: "I enjoy working with systems, algorithms, and data",
      },
      {
        value: "mixed",
        label: "Mix of Both",
        description: "I like combining creativity with technical problem-solving",
      },
      {
        value: "backend",
        label: "Behind the Scenes",
        description: "I prefer infrastructure, databases, and backend systems",
      },
    ],
  },
];
