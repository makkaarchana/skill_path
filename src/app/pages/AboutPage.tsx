import { motion } from "motion/react";
import { Card } from "@/app/components/ui/card";
import { Target, Heart, Users, Zap } from "lucide-react";

export function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 py-12">
      <div className="container max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center"
        >
          <h1 className="text-5xl font-bold mb-4">About SkillPath</h1>
          <p className="text-xl text-muted-foreground">
            Eliminating confusion, one learning journey at a time
          </p>
        </motion.div>

        <div className="space-y-8">
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
            <p className="text-muted-foreground leading-relaxed">
              We built SkillPath because we saw too many talented students stuck in analysis
              paralysis—drowning in options, overwhelmed by advice, and unsure where to start.
              The internet is full of courses, but there's no clear path forward.
            </p>
            <p className="text-muted-foreground leading-relaxed mt-4">
              SkillPath removes that confusion by providing personalized, AI-powered guidance
              that shows you exactly what to learn, in what order, and why it matters for your
              goals. No more guessing. No more random course hopping. Just a clear roadmap to
              your future.
            </p>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-6 h-full">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-primary/10">
                      <value.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-2">{value.title}</h3>
                      <p className="text-muted-foreground text-sm">{value.description}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4">Why We're Different</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="mt-1 text-primary">✓</div>
                <div>
                  <h4 className="font-semibold mb-1">Outcome-First Approach</h4>
                  <p className="text-sm text-muted-foreground">
                    We don't just list courses. We show you what you'll become, which jobs
                    you'll unlock, and the real projects you'll build.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1 text-primary">✓</div>
                <div>
                  <h4 className="font-semibold mb-1">Honest Reality Checks</h4>
                  <p className="text-sm text-muted-foreground">
                    No fake hype. We tell you the truth about market demand, competition,
                    and effort required so you can make informed decisions.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1 text-primary">✓</div>
                <div>
                  <h4 className="font-semibold mb-1">Adaptive Learning Paths</h4>
                  <p className="text-sm text-muted-foreground">
                    Your path evolves as you progress. We show you where you are now, what's
                    next, and optional specializations to explore.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1 text-primary">✓</div>
                <div>
                  <h4 className="font-semibold mb-1">Comparison Tools</h4>
                  <p className="text-sm text-muted-foreground">
                    Stop second-guessing. Compare career paths side-by-side to see salary,
                    difficulty, and growth potential before committing.
                  </p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-8 bg-primary text-primary-foreground">
            <h2 className="text-2xl font-bold mb-4">The Future Vision</h2>
            <p className="opacity-90 leading-relaxed">
              We're building more than just a platform—we're creating a movement to democratize
              quality education and career guidance. Our vision is a world where every student
              knows exactly what to learn, why it matters, and how to achieve their goals.
            </p>
            <p className="opacity-90 leading-relaxed mt-4">
              From personalized mentorship to community success stories, we're constantly
              innovating to give you the clarity and confidence you need to succeed.
            </p>
          </Card>

          <div className="text-center py-8">
            <p className="text-muted-foreground">
              Have questions or feedback? We'd love to hear from you.
            </p>
            <p className="text-muted-foreground mt-2">
              <strong>Email:</strong> hello@skillpath.com
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

const values = [
  {
    icon: Target,
    title: "Clarity Over Complexity",
    description:
      "We cut through the noise to give you simple, actionable guidance that actually works.",
  },
  {
    icon: Heart,
    title: "Student-First Always",
    description:
      "Every decision we make prioritizes what's best for learners, not what's easy or profitable.",
  },
  {
    icon: Users,
    title: "Community Driven",
    description:
      "We learn from real student experiences and success stories to constantly improve our guidance.",
  },
  {
    icon: Zap,
    title: "Powered by Innovation",
    description:
      "We leverage AI and data science to provide personalized recommendations at scale.",
  },
];
