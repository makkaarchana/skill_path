import { useState } from "react";
import { motion } from "motion/react";
import { Card } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import { Avatar, AvatarFallback } from "@/app/components/ui/avatar";
import { Badge } from "@/app/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs";
import { User, Mail, Calendar, Target, Award, Clock } from "lucide-react";

export function ProfilePage() {
  const [name, setName] = useState("Alex Johnson");
  const [email, setEmail] = useState("alex.johnson@example.com");

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 py-12">
      <div className="container max-w-5xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-2">Your Profile</h1>
          <p className="text-xl text-muted-foreground">
            Manage your learning journey and preferences
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="p-6">
              <div className="flex flex-col items-center text-center">
                <Avatar className="h-24 w-24 mb-4">
                  <AvatarFallback className="text-2xl">
                    {name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <h2 className="text-xl font-bold mb-1">{name}</h2>
                <p className="text-sm text-muted-foreground mb-4">{email}</p>
                <Badge variant="secondary">Full Stack Developer Path</Badge>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold mb-4">Learning Stats</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">Days Active</span>
                  </div>
                  <span className="font-semibold">24</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Target className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">Skills Completed</span>
                  </div>
                  <span className="font-semibold">3/15</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">Achievements</span>
                  </div>
                  <span className="font-semibold">5</span>
                </div>
              </div>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="info" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="info">Personal Info</TabsTrigger>
                <TabsTrigger value="progress">Progress</TabsTrigger>
                <TabsTrigger value="preferences">Preferences</TabsTrigger>
              </TabsList>

              <TabsContent value="info" className="mt-6">
                <Card className="p-6">
                  <h3 className="text-xl font-bold mb-6">Personal Information</h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <div className="flex gap-2">
                        <div className="relative flex-1">
                          <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="pl-10"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="pl-10"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="joined">Member Since</Label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="joined"
                          value="January 1, 2026"
                          disabled
                          className="pl-10"
                        />
                      </div>
                    </div>

                    <div className="pt-4">
                      <Button>Save Changes</Button>
                    </div>
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="progress" className="mt-6">
                <Card className="p-6">
                  <h3 className="text-xl font-bold mb-6">Your Learning Progress</h3>
                  <div className="space-y-6">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">HTML & CSS Fundamentals</span>
                        <span className="text-sm text-muted-foreground">100%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full" style={{ width: "100%" }} />
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">JavaScript Basics</span>
                        <span className="text-sm text-muted-foreground">75%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full" style={{ width: "75%" }} />
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">Git & GitHub</span>
                        <span className="text-sm text-muted-foreground">40%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full" style={{ width: "40%" }} />
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">React.js</span>
                        <span className="text-sm text-muted-foreground">0%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div className="bg-muted h-2 rounded-full" style={{ width: "0%" }} />
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 p-4 bg-muted rounded-lg">
                    <p className="text-sm">
                      <strong>Keep it up!</strong> You've completed 3 out of 15 skills in your
                      learning path. At this pace, you'll be job-ready in approximately 5
                      months.
                    </p>
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="preferences" className="mt-6">
                <Card className="p-6">
                  <h3 className="text-xl font-bold mb-6">Learning Preferences</h3>
                  <div className="space-y-6">
                    <div>
                      <Label className="text-base mb-3 block">Difficulty Preference</Label>
                      <div className="flex gap-2">
                        <Button variant="outline">Easy</Button>
                        <Button variant="default">Medium</Button>
                        <Button variant="outline">Challenging</Button>
                      </div>
                    </div>

                    <div>
                      <Label className="text-base mb-3 block">Learning Style</Label>
                      <div className="flex gap-2 flex-wrap">
                        <Badge variant="default">Video Tutorials</Badge>
                        <Badge variant="secondary">Hands-on Projects</Badge>
                        <Badge variant="secondary">Reading Documentation</Badge>
                        <Badge variant="secondary">Interactive Exercises</Badge>
                      </div>
                    </div>

                    <div>
                      <Label className="text-base mb-3 block">Daily Learning Goal</Label>
                      <Input type="number" value="2" className="w-32" />
                      <p className="text-sm text-muted-foreground mt-2">Hours per day</p>
                    </div>

                    <div className="pt-4">
                      <Button>Update Preferences</Button>
                    </div>
                  </div>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}
