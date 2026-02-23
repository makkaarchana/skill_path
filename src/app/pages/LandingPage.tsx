import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, Target, TrendingUp, Map, Users, Brain, Zap } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Card } from "@/app/components/ui/card";

export function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* Hero Section */}
      <section className="container mx-auto px-4 pt-20 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Stop Wondering.<br />Start Learning.
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8">
            SkillPath uses AI to guide you from confusion to clarity. 
            Discover the perfect learning path based on your interests, strengths, and goals.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button asChild size="lg" className="text-lg">
              <Link to="/quiz">
                Take the Quiz <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-lg">
              <Link to="/compare">Compare Careers</Link>
            </Button>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Why SkillPath?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="p-6 h-full hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary/10">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="container mx-auto px-4 py-16 bg-muted/30 rounded-3xl my-16">
        <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <div key={step.title} className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                {index + 1}
              </div>
              <h3 className="font-semibold text-xl mb-2">{step.title}</h3>
              <p className="text-muted-foreground">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto"
        >
          <h2 className="text-4xl font-bold mb-4">Ready to Find Your Path?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join thousands of students who've eliminated confusion and started their learning journey with confidence.
          </p>
          <Button asChild size="lg" className="text-lg">
            <Link to="/quiz">
              Start Your Journey <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </motion.div>
      </section>
    </div>
  );
}

const features = [
  {
    icon: Brain,
    title: "AI-Powered Guidance",
    description: "Smart quiz analyzes your interests, aptitude, and goals to create a personalized learning path tailored just for you.",
  },
  {
    icon: Map,
    title: "Clear Roadmaps",
    description: "Get step-by-step paths from beginner to job-ready, with timelines and skills required at every stage.",
  },
  {
    icon: Target,
    title: "Outcome-First Learning",
    description: "Every course shows exactly what you'll become, which jobs you'll unlock, and real projects you'll build.",
  },
  {
    icon: TrendingUp,
    title: "Reality Check",
    description: "Honest insights about market demand, competition, and effort required—no fake hype, just truth.",
  },
  {
    icon: Users,
    title: "Career Comparison",
    description: "Compare multiple paths side-by-side to make informed decisions based on salary, difficulty, and growth.",
  },
  {
    icon: Zap,
    title: "Adaptive Progress",
    description: "Visual skill map shows where you are now, what's next, and optional specializations to explore.",
  },
];

const steps = [
  {
    title: "Take the Quiz",
    description: "Answer questions about your interests, strengths, and learning goals in just 5 minutes.",
  },
  {
    title: "Get Your Path",
    description: "Receive a personalized roadmap with clear milestones and realistic timelines.",
  },
  {
    title: "Start Learning",
    description: "Follow your customized path with confidence, knowing exactly where you're headed.",
  },
];
