import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Card } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Progress } from "@/app/components/ui/progress";
import { Badge } from "@/app/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
} from "recharts";
import {
  Target,
  Clock,
  Briefcase,
  TrendingUp,
  Star,
  Calendar,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

export function DashboardPage() {
  const [skillPath, setSkillPath] = useState(generateSkillPath());

  useEffect(() => {
    const answers = localStorage.getItem("quizAnswers");
    if (answers) {
      setSkillPath(generateSkillPath(JSON.parse(answers)));
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-2">Your Personalized SkillPath</h1>
          <p className="text-xl text-muted-foreground">
            Based on your interests and goals, here's your roadmap to becoming a{" "}
            {skillPath.career}
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <stat.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
                <div className="text-2xl font-bold">{stat.value}</div>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Roadmap */}
            <Card className="p-6">
              <h2 className="text-2xl font-bold mb-6">Your Learning Roadmap</h2>
              <Tabs defaultValue="beginner" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="beginner">Beginner</TabsTrigger>
                  <TabsTrigger value="intermediate">Intermediate</TabsTrigger>
                  <TabsTrigger value="advanced">Advanced</TabsTrigger>
                </TabsList>
                <TabsContent value="beginner" className="space-y-4 mt-6">
                  {skillPath.roadmap.beginner.map((skill, index) => (
                    <SkillCard key={skill.name} skill={skill} index={index} />
                  ))}
                </TabsContent>
                <TabsContent value="intermediate" className="space-y-4 mt-6">
                  {skillPath.roadmap.intermediate.map((skill, index) => (
                    <SkillCard key={skill.name} skill={skill} index={index} />
                  ))}
                </TabsContent>
                <TabsContent value="advanced" className="space-y-4 mt-6">
                  {skillPath.roadmap.advanced.map((skill, index) => (
                    <SkillCard key={skill.name} skill={skill} index={index} />
                  ))}
                </TabsContent>
              </Tabs>
            </Card>

            {/* Reality Check */}
            <Card className="p-6">
              <h2 className="text-2xl font-bold mb-4">Reality Check</h2>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold">Market Demand</span>
                    <Badge variant="secondary">{skillPath.reality.demand}</Badge>
                  </div>
                  <Progress value={85} className="h-2" />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold">Competition Level</span>
                    <Badge variant="secondary">{skillPath.reality.competition}</Badge>
                  </div>
                  <Progress value={60} className="h-2" />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold">Effort Required</span>
                    <Badge variant="secondary">{skillPath.reality.effort}</Badge>
                  </div>
                  <Progress value={70} className="h-2" />
                </div>
                <div className="pt-4 border-t">
                  <p className="text-sm text-muted-foreground">{skillPath.reality.note}</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Skill Radar */}
            <Card className="p-6">
              <h3 className="text-lg font-bold mb-4">Your Skill Profile</h3>
              <ResponsiveContainer width="100%" height={250}>
                <RadarChart data={skillData}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="skill" />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} />
                  <Radar
                    name="Current"
                    dataKey="current"
                    stroke="hsl(var(--primary))"
                    fill="hsl(var(--primary))"
                    fillOpacity={0.6}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </Card>

            {/* Career Outcomes */}
            <Card className="p-6">
              <h3 className="text-lg font-bold mb-4">What You'll Become</h3>
              <div className="space-y-3">
                {skillPath.outcomes.map((outcome) => (
                  <div key={outcome} className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
                    <span className="text-sm">{outcome}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Job Roles */}
            <Card className="p-6">
              <h3 className="text-lg font-bold mb-4">Jobs You'll Unlock</h3>
              <div className="space-y-2">
                {skillPath.jobs.map((job) => (
                  <Badge key={job} variant="outline" className="mr-2 mb-2">
                    {job}
                  </Badge>
                ))}
              </div>
            </Card>

            {/* Next Steps */}
            <Card className="p-6 bg-primary text-primary-foreground">
              <h3 className="text-lg font-bold mb-2">Ready to Start?</h3>
              <p className="text-sm mb-4 opacity-90">
                If you start today, you could be job-ready in 6 months!
              </p>
              <Button asChild variant="secondary" className="w-full">
                <Link to="/courses">
                  Browse Courses <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

function SkillCard({ skill, index }: { skill: any; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      className="flex items-start gap-4 p-4 rounded-lg border hover:bg-accent transition-colors"
    >
      <div className="mt-1">
        <CheckCircle2 className="h-5 w-5 text-primary" />
      </div>
      <div className="flex-1">
        <h4 className="font-semibold mb-1">{skill.name}</h4>
        <p className="text-sm text-muted-foreground mb-2">{skill.description}</p>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            {skill.duration}
          </span>
          <span className="flex items-center gap-1">
            <Star className="h-4 w-4" />
            {skill.difficulty}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

const stats = [
  { icon: Target, label: "Career Path", value: "Web Developer" },
  { icon: Clock, label: "Est. Duration", value: "6 Months" },
  { icon: Briefcase, label: "Avg. Salary", value: "$75k" },
  { icon: TrendingUp, label: "Growth Rate", value: "+18%" },
];

const skillData = [
  { skill: "Frontend", current: 30 },
  { skill: "Backend", current: 20 },
  { skill: "Database", current: 15 },
  { skill: "DevOps", current: 10 },
  { skill: "Testing", current: 25 },
];

function generateSkillPath(answers?: any) {
  return {
    career: "Full Stack Web Developer",
    roadmap: {
      beginner: [
        {
          name: "HTML & CSS Fundamentals",
          description: "Build responsive web pages from scratch",
          duration: "3-4 weeks",
          difficulty: "Easy",
        },
        {
          name: "JavaScript Basics",
          description: "Learn programming fundamentals and DOM manipulation",
          duration: "4-6 weeks",
          difficulty: "Medium",
        },
        {
          name: "Git & GitHub",
          description: "Version control and collaboration essentials",
          duration: "1 week",
          difficulty: "Easy",
        },
      ],
      intermediate: [
        {
          name: "React.js",
          description: "Build modern, interactive user interfaces",
          duration: "6-8 weeks",
          difficulty: "Medium",
        },
        {
          name: "Node.js & Express",
          description: "Create RESTful APIs and backend services",
          duration: "4-6 weeks",
          difficulty: "Medium",
        },
        {
          name: "MongoDB/PostgreSQL",
          description: "Database design and management",
          duration: "3-4 weeks",
          difficulty: "Medium",
        },
      ],
      advanced: [
        {
          name: "TypeScript",
          description: "Type-safe JavaScript for large applications",
          duration: "2-3 weeks",
          difficulty: "Medium",
        },
        {
          name: "Testing & CI/CD",
          description: "Jest, Cypress, and deployment automation",
          duration: "3-4 weeks",
          difficulty: "Hard",
        },
        {
          name: "Cloud & DevOps",
          description: "AWS/Azure basics and container orchestration",
          duration: "4-5 weeks",
          difficulty: "Hard",
        },
      ],
    },
    reality: {
      demand: "Very High",
      competition: "Moderate",
      effort: "High",
      note: "Web development has excellent job prospects, but it requires consistent practice and portfolio projects. The market is competitive for entry-level roles, but becomes easier once you have 1-2 years of experience.",
    },
    outcomes: [
      "Build full-stack web applications from scratch",
      "Create RESTful APIs and manage databases",
      "Deploy applications to cloud platforms",
      "Work with modern JavaScript frameworks",
      "Collaborate using Git and Agile methodologies",
    ],
    jobs: [
      "Frontend Developer",
      "Backend Developer",
      "Full Stack Developer",
      "React Developer",
      "Node.js Developer",
      "Software Engineer",
    ],
  };
}
