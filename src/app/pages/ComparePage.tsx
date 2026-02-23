import { useState } from "react";
import { motion } from "motion/react";
import { Card } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Badge } from "@/app/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/app/components/ui/table";
import {
  DollarSign,
  Clock,
  TrendingUp,
  Users,
  Award,
  AlertCircle,
} from "lucide-react";

const careers = {
  "web-dev": {
    name: "Web Development",
    salary: "$65k - $120k",
    timeToReady: "4-8 months",
    difficulty: "Medium",
    marketDemand: "Very High",
    competition: "High",
    growth: "+18%",
    pros: [
      "High demand across all industries",
      "Can freelance easily",
      "Remote work opportunities",
      "Continuous learning keeps it interesting",
    ],
    cons: [
      "Highly competitive for entry-level",
      "Fast-paced technology changes",
      "Requires constant upskilling",
      "Can be deadline-intensive",
    ],
    skills: ["HTML/CSS", "JavaScript", "React", "Node.js", "Git"],
  },
  "data-science": {
    name: "Data Science",
    salary: "$80k - $150k",
    timeToReady: "8-12 months",
    difficulty: "Hard",
    marketDemand: "Very High",
    competition: "Medium",
    growth: "+31%",
    pros: [
      "Excellent salary potential",
      "High intellectual challenge",
      "Growing demand in all sectors",
      "Impactful work with real data",
    ],
    cons: [
      "Requires strong math/statistics",
      "Longer learning curve",
      "Often needs advanced degree",
      "Can involve repetitive data cleaning",
    ],
    skills: ["Python", "Statistics", "Machine Learning", "SQL", "Pandas"],
  },
  "cybersecurity": {
    name: "Cybersecurity",
    salary: "$75k - $140k",
    timeToReady: "6-12 months",
    difficulty: "Hard",
    marketDemand: "Extremely High",
    competition: "Low",
    growth: "+35%",
    pros: [
      "Massive talent shortage",
      "Excellent job security",
      "Diverse specialization options",
      "Critical and meaningful work",
    ],
    cons: [
      "High-pressure environment",
      "Need to stay ahead of threats",
      "Certifications can be expensive",
      "On-call responsibilities",
    ],
    skills: ["Network Security", "Linux", "Penetration Testing", "Cryptography", "Python"],
  },
  "ui-ux": {
    name: "UI/UX Design",
    salary: "$60k - $110k",
    timeToReady: "3-6 months",
    difficulty: "Easy-Medium",
    marketDemand: "High",
    competition: "High",
    growth: "+24%",
    pros: [
      "Creative and technical blend",
      "Visible impact on products",
      "Strong freelance market",
      "User-focused work",
    ],
    cons: [
      "Subjective feedback can be tough",
      "Requires strong portfolio",
      "Sometimes seen as 'just design'",
      "Stakeholder management challenges",
    ],
    skills: ["Figma", "User Research", "Prototyping", "HTML/CSS", "Design Systems"],
  },
};

export function ComparePage() {
  const [selected1, setSelected1] = useState<string>("web-dev");
  const [selected2, setSelected2] = useState<string>("data-science");
  const [selected3, setSelected3] = useState<string>("cybersecurity");

  const career1 = careers[selected1 as keyof typeof careers];
  const career2 = careers[selected2 as keyof typeof careers];
  const career3 = careers[selected3 as keyof typeof careers];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 py-12">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-2">Compare Career Paths</h1>
          <p className="text-xl text-muted-foreground">
            Make informed decisions by comparing different paths side-by-side
          </p>
        </motion.div>

        {/* Career Selectors */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="p-6">
            <label className="text-sm font-medium mb-2 block">Career Path 1</label>
            <Select value={selected1} onValueChange={setSelected1}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(careers).map(([key, career]) => (
                  <SelectItem key={key} value={key}>
                    {career.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Card>

          <Card className="p-6">
            <label className="text-sm font-medium mb-2 block">Career Path 2</label>
            <Select value={selected2} onValueChange={setSelected2}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(careers).map(([key, career]) => (
                  <SelectItem key={key} value={key}>
                    {career.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Card>

          <Card className="p-6">
            <label className="text-sm font-medium mb-2 block">Career Path 3</label>
            <Select value={selected3} onValueChange={setSelected3}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(careers).map(([key, career]) => (
                  <SelectItem key={key} value={key}>
                    {career.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Card>
        </div>

        {/* Comparison Table */}
        <Card className="mb-8 overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[200px]">Criteria</TableHead>
                <TableHead>{career1.name}</TableHead>
                <TableHead>{career2.name}</TableHead>
                <TableHead>{career3.name}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium flex items-center gap-2">
                  <DollarSign className="h-4 w-4" />
                  Salary Range
                </TableCell>
                <TableCell>{career1.salary}</TableCell>
                <TableCell>{career2.salary}</TableCell>
                <TableCell>{career3.salary}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  Time to Job-Ready
                </TableCell>
                <TableCell>{career1.timeToReady}</TableCell>
                <TableCell>{career2.timeToReady}</TableCell>
                <TableCell>{career3.timeToReady}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium flex items-center gap-2">
                  <AlertCircle className="h-4 w-4" />
                  Difficulty Level
                </TableCell>
                <TableCell>
                  <Badge variant={getDifficultyVariant(career1.difficulty)}>
                    {career1.difficulty}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge variant={getDifficultyVariant(career2.difficulty)}>
                    {career2.difficulty}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge variant={getDifficultyVariant(career3.difficulty)}>
                    {career3.difficulty}
                  </Badge>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium flex items-center gap-2">
                  <TrendingUp className="h-4 w-4" />
                  Market Demand
                </TableCell>
                <TableCell>{career1.marketDemand}</TableCell>
                <TableCell>{career2.marketDemand}</TableCell>
                <TableCell>{career3.marketDemand}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  Competition
                </TableCell>
                <TableCell>{career1.competition}</TableCell>
                <TableCell>{career2.competition}</TableCell>
                <TableCell>{career3.competition}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium flex items-center gap-2">
                  <Award className="h-4 w-4" />
                  Growth Rate
                </TableCell>
                <TableCell>{career1.growth}</TableCell>
                <TableCell>{career2.growth}</TableCell>
                <TableCell>{career3.growth}</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </Card>

        {/* Detailed Comparison */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <CareerDetailCard career={career1} />
          <CareerDetailCard career={career2} />
          <CareerDetailCard career={career3} />
        </div>
      </div>
    </div>
  );
}

function CareerDetailCard({ career }: { career: any }) {
  return (
    <Card className="p-6">
      <h3 className="text-xl font-bold mb-4">{career.name}</h3>

      <div className="space-y-4">
        <div>
          <h4 className="font-semibold text-sm text-muted-foreground mb-2">
            Key Skills Required
          </h4>
          <div className="flex flex-wrap gap-2">
            {career.skills.map((skill: string) => (
              <Badge key={skill} variant="secondary">
                {skill}
              </Badge>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-semibold text-sm text-green-600 mb-2">Pros</h4>
          <ul className="space-y-1">
            {career.pros.map((pro: string) => (
              <li key={pro} className="text-sm flex items-start gap-2">
                <span className="text-green-600">+</span>
                <span>{pro}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-sm text-red-600 mb-2">Cons</h4>
          <ul className="space-y-1">
            {career.cons.map((con: string) => (
              <li key={con} className="text-sm flex items-start gap-2">
                <span className="text-red-600">-</span>
                <span>{con}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Card>
  );
}

function getDifficultyVariant(difficulty: string): "default" | "secondary" | "destructive" {
  if (difficulty === "Easy" || difficulty === "Easy-Medium") return "default";
  if (difficulty === "Medium") return "secondary";
  return "destructive";
}
