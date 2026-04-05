"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  BarChart3,
  TrendingUp,
  Clock,
  Target,
  BookOpen,
  Award,
} from "lucide-react"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts"
import { useState } from "react"

// Weekly study hours data
const weeklyData = [
  { day: "Mon", hours: 4.5, tasks: 5 },
  { day: "Tue", hours: 3.2, tasks: 3 },
  { day: "Wed", hours: 5.8, tasks: 7 },
  { day: "Thu", hours: 2.5, tasks: 2 },
  { day: "Fri", hours: 6.2, tasks: 8 },
  { day: "Sat", hours: 4.0, tasks: 4 },
  { day: "Sun", hours: 3.5, tasks: 3 },
]

// Monthly study hours data
const monthlyData = [
  { month: "Jan", hours: 45, tasks: 32 },
  { month: "Feb", hours: 52, tasks: 38 },
  { month: "Mar", hours: 48, tasks: 35 },
  { month: "Apr", hours: 61, tasks: 42 },
  { month: "May", hours: 55, tasks: 40 },
  { month: "Jun", hours: 67, tasks: 48 },
]

// Subject distribution data
const subjectData = [
  { name: "Math", value: 25, color: "#58a6ff" },
  { name: "Physics", value: 20, color: "#a371f7" },
  { name: "Chemistry", value: 15, color: "#3fb950" },
  { name: "English", value: 18, color: "#f0883e" },
  { name: "History", value: 12, color: "#f778ba" },
  { name: "Computer Science", value: 10, color: "#79c0ff" },
]

// Performance data
const performanceData = [
  { week: "W1", score: 72, average: 70 },
  { week: "W2", score: 78, average: 71 },
  { week: "W3", score: 75, average: 72 },
  { week: "W4", score: 82, average: 73 },
  { week: "W5", score: 85, average: 74 },
  { week: "W6", score: 88, average: 75 },
]

// Daily focus time
const focusData = [
  { time: "6AM", focus: 20 },
  { time: "8AM", focus: 45 },
  { time: "10AM", focus: 80 },
  { time: "12PM", focus: 60 },
  { time: "2PM", focus: 90 },
  { time: "4PM", focus: 75 },
  { time: "6PM", focus: 55 },
  { time: "8PM", focus: 40 },
  { time: "10PM", focus: 25 },
]

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState("week")

  const totalHours = weeklyData.reduce((sum, day) => sum + day.hours, 0)
  const totalTasks = weeklyData.reduce((sum, day) => sum + day.tasks, 0)
  const avgHoursPerDay = (totalHours / 7).toFixed(1)

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
          <p className="text-muted-foreground">Track your study progress and performance</p>
        </div>
        <Select value={timeRange} onValueChange={setTimeRange}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select time range" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="week">This Week</SelectItem>
            <SelectItem value="month">This Month</SelectItem>
            <SelectItem value="year">This Year</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Stats Overview */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Study Hours
            </CardTitle>
            <Clock className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{totalHours.toFixed(1)}h</div>
            <p className="text-xs text-chart-2">+12% from last week</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Tasks Completed
            </CardTitle>
            <Target className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{totalTasks}</div>
            <p className="text-xs text-chart-2">+8 from last week</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Avg. Hours/Day
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{avgHoursPerDay}h</div>
            <p className="text-xs text-chart-2">On track for goal</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Current Streak
            </CardTitle>
            <Award className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">7 days</div>
            <p className="text-xs text-chart-2">Personal best!</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Study Hours Chart */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <BarChart3 className="h-5 w-5 text-primary" />
              Study Hours (This Week)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={weeklyData}>
                <defs>
                  <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#58a6ff" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#58a6ff" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#30363d" />
                <XAxis dataKey="day" stroke="#8b949e" fontSize={12} />
                <YAxis stroke="#8b949e" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#161b22",
                    border: "1px solid #30363d",
                    borderRadius: "8px",
                    color: "#c9d1d9",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="hours"
                  stroke="#58a6ff"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorHours)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Subject Distribution */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <BookOpen className="h-5 w-5 text-primary" />
              Subject Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={subjectData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {subjectData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#161b22",
                    border: "1px solid #30363d",
                    borderRadius: "8px",
                    color: "#c9d1d9",
                  }}
                  formatter={(value: number) => [`${value}%`, "Time spent"]}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 flex flex-wrap justify-center gap-4">
              {subjectData.map((subject) => (
                <div key={subject.name} className="flex items-center gap-2">
                  <div
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: subject.color }}
                  />
                  <span className="text-xs text-muted-foreground">{subject.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Performance Trend */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <TrendingUp className="h-5 w-5 text-primary" />
              Performance Trend
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#30363d" />
                <XAxis dataKey="week" stroke="#8b949e" fontSize={12} />
                <YAxis stroke="#8b949e" fontSize={12} domain={[60, 100]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#161b22",
                    border: "1px solid #30363d",
                    borderRadius: "8px",
                    color: "#c9d1d9",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="#58a6ff"
                  strokeWidth={2}
                  dot={{ fill: "#58a6ff", strokeWidth: 2 }}
                  name="Your Score"
                />
                <Line
                  type="monotone"
                  dataKey="average"
                  stroke="#8b949e"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={false}
                  name="Class Average"
                />
              </LineChart>
            </ResponsiveContainer>
            <div className="mt-4 flex justify-center gap-6">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-primary" />
                <span className="text-xs text-muted-foreground">Your Score</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-muted-foreground" />
                <span className="text-xs text-muted-foreground">Class Average</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Focus Time Distribution */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <Clock className="h-5 w-5 text-primary" />
              Daily Focus Pattern
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={focusData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#30363d" />
                <XAxis dataKey="time" stroke="#8b949e" fontSize={12} />
                <YAxis stroke="#8b949e" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#161b22",
                    border: "1px solid #30363d",
                    borderRadius: "8px",
                    color: "#c9d1d9",
                  }}
                  formatter={(value: number) => [`${value}%`, "Focus Level"]}
                />
                <Bar dataKey="focus" fill="#3fb950" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <p className="mt-4 text-center text-sm text-muted-foreground">
              Your peak focus time is around <span className="font-medium text-chart-2">2PM - 4PM</span>
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Monthly Overview */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-foreground">
            <BarChart3 className="h-5 w-5 text-primary" />
            Monthly Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#30363d" />
              <XAxis dataKey="month" stroke="#8b949e" fontSize={12} />
              <YAxis yAxisId="left" stroke="#8b949e" fontSize={12} />
              <YAxis yAxisId="right" orientation="right" stroke="#8b949e" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#161b22",
                  border: "1px solid #30363d",
                  borderRadius: "8px",
                  color: "#c9d1d9",
                }}
              />
              <Bar yAxisId="left" dataKey="hours" fill="#58a6ff" radius={[4, 4, 0, 0]} name="Study Hours" />
              <Bar yAxisId="right" dataKey="tasks" fill="#a371f7" radius={[4, 4, 0, 0]} name="Tasks Completed" />
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-4 flex justify-center gap-6">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-primary" />
              <span className="text-xs text-muted-foreground">Study Hours</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-chart-4" />
              <span className="text-xs text-muted-foreground">Tasks Completed</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
