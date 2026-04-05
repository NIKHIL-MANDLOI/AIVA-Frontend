"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Calendar,
  CheckCircle2,
  Clock,
  Flame,
  ListTodo,
  Send,
  Sparkles,
  TrendingUp,
} from "lucide-react"
import { cn } from "@/lib/utils"

// Stats data
const stats = [
  {
    title: "Today's Plan",
    value: "5 Tasks",
    description: "3 completed",
    icon: Calendar,
    trend: "+2 from yesterday",
  },
  {
    title: "Pending Tasks",
    value: "8",
    description: "2 due today",
    icon: ListTodo,
    trend: "-3 from last week",
  },
  {
    title: "Completion %",
    value: "78%",
    description: "This week",
    icon: TrendingUp,
    trend: "+12% improvement",
  },
  {
    title: "Study Streak",
    value: "7 Days",
    description: "Personal best!",
    icon: Flame,
    trend: "Keep it going!",
  },
]

// Tasks data
const initialTasks = [
  { id: 1, title: "Complete Math Assignment", priority: "high", completed: false, dueTime: "2:00 PM" },
  { id: 2, title: "Review Physics Notes", priority: "medium", completed: false, dueTime: "4:00 PM" },
  { id: 3, title: "Submit English Essay", priority: "high", completed: true, dueTime: "6:00 PM" },
  { id: 4, title: "Practice Coding Problems", priority: "low", completed: false, dueTime: "8:00 PM" },
  { id: 5, title: "Read History Chapter 5", priority: "medium", completed: false, dueTime: "9:00 PM" },
]

// Static heatmap data pattern (52 weeks x 7 days) - pre-defined for hydration consistency
// Pattern repeats to create a realistic study consistency visualization
const heatmapLevels = [
  [2, 3, 4, 3, 2, 1, 0], [3, 4, 3, 2, 3, 2, 1], [4, 3, 2, 3, 4, 3, 2], [2, 3, 4, 4, 3, 2, 1],
  [3, 2, 1, 2, 3, 4, 3], [4, 4, 3, 2, 1, 2, 3], [2, 3, 4, 3, 2, 1, 2], [3, 4, 4, 3, 2, 3, 4],
  [1, 2, 3, 4, 3, 2, 1], [2, 3, 2, 1, 2, 3, 4], [4, 3, 2, 3, 4, 4, 3], [3, 2, 1, 0, 1, 2, 3],
  [2, 3, 4, 3, 2, 3, 4], [4, 4, 3, 2, 1, 2, 3], [3, 2, 3, 4, 3, 2, 1], [2, 1, 2, 3, 4, 3, 2],
  [1, 2, 3, 2, 1, 2, 3], [3, 4, 4, 3, 2, 1, 2], [4, 3, 2, 3, 4, 3, 2], [2, 3, 4, 4, 3, 2, 1],
  [3, 2, 1, 2, 3, 4, 4], [4, 3, 2, 1, 2, 3, 4], [2, 3, 4, 3, 2, 1, 0], [3, 4, 3, 2, 3, 4, 3],
  [1, 0, 1, 2, 3, 4, 3], [2, 1, 2, 3, 4, 3, 2], [4, 3, 4, 4, 3, 2, 1], [3, 4, 3, 2, 1, 2, 3],
  [2, 3, 2, 1, 2, 3, 4], [4, 4, 3, 2, 3, 4, 3], [3, 2, 1, 2, 3, 2, 1], [2, 3, 4, 3, 4, 3, 2],
  [1, 2, 3, 4, 3, 2, 3], [3, 4, 4, 3, 2, 1, 2], [4, 3, 2, 1, 2, 3, 4], [2, 1, 2, 3, 4, 4, 3],
  [3, 2, 3, 4, 3, 2, 1], [4, 3, 4, 3, 2, 3, 4], [2, 4, 3, 2, 1, 2, 3], [1, 2, 1, 2, 3, 4, 4],
  [3, 4, 3, 2, 3, 4, 3], [4, 3, 2, 1, 2, 3, 2], [2, 1, 2, 3, 4, 3, 4], [3, 2, 3, 4, 3, 2, 1],
  [4, 3, 4, 3, 2, 1, 2], [2, 4, 3, 2, 3, 4, 3], [1, 2, 1, 2, 3, 4, 4], [3, 4, 3, 2, 1, 2, 3],
  [4, 3, 2, 3, 4, 3, 2], [2, 1, 2, 3, 4, 4, 3], [3, 2, 3, 4, 3, 2, 1], [4, 3, 4, 3, 2, 3, 4],
]

// AI Chat messages
const initialMessages = [
  { role: "assistant", content: "Hi! I'm AIVA, your AI study assistant. How can I help you today?" },
]

export default function DashboardPage() {
  const [tasks, setTasks] = useState(initialTasks)
  const [messages, setMessages] = useState(initialMessages)
  const [inputMessage, setInputMessage] = useState("")

  const toggleTask = (id: number) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return
    
    setMessages([...messages, { role: "user", content: inputMessage }])
    
    // Simulate AI response
    setTimeout(() => {
      setMessages(prev => [...prev, {
        role: "assistant",
        content: "I understand you want to " + inputMessage.toLowerCase() + ". Let me help you with that! Based on your current study patterns, I recommend focusing on your high-priority tasks first."
      }])
    }, 1000)
    
    setInputMessage("")
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "bg-destructive/20 text-destructive border-destructive/30"
      case "medium": return "bg-chart-3/20 text-chart-3 border-chart-3/30"
      case "low": return "bg-chart-2/20 text-chart-2 border-chart-2/30"
      default: return "bg-muted text-muted-foreground"
    }
  }

  const getHeatmapColor = (level: number) => {
    switch (level) {
      case 0: return "bg-card"
      case 1: return "bg-chart-2/20"
      case 2: return "bg-chart-2/40"
      case 3: return "bg-chart-2/60"
      case 4: return "bg-chart-2"
      default: return "bg-card"
    }
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here&apos;s your study overview.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="bg-card border-border">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
              <p className="mt-1 text-xs text-chart-2">{stat.trend}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Column - Heatmap & Tasks */}
        <div className="space-y-6 lg:col-span-2">
          {/* Study Consistency Heatmap */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-foreground">
                <TrendingUp className="h-5 w-5 text-primary" />
                Study Consistency
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <div className="flex gap-1">
                  {heatmapLevels.map((week, weekIndex) => (
                    <div key={weekIndex} className="flex flex-col gap-1">
                      {week.map((level, dayIndex) => (
                        <div
                          key={dayIndex}
                          className={cn(
                            "h-3 w-3 rounded-sm border border-border transition-colors hover:border-primary",
                            getHeatmapColor(level)
                          )}
                          title={`Week ${weekIndex + 1}, Day ${dayIndex + 1}`}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-4 flex items-center justify-end gap-2 text-xs text-muted-foreground">
                <span>Less</span>
                {[0, 1, 2, 3, 4].map((level) => (
                  <div
                    key={level}
                    className={cn("h-3 w-3 rounded-sm border border-border", getHeatmapColor(level))}
                  />
                ))}
                <span>More</span>
              </div>
            </CardContent>
          </Card>

          {/* Task List */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-foreground">
                <ListTodo className="h-5 w-5 text-primary" />
                Today&apos;s Tasks
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {tasks.map((task) => (
                  <div
                    key={task.id}
                    className={cn(
                      "flex items-center justify-between rounded-lg border border-border bg-background p-3 transition-all duration-200 hover:border-primary/50",
                      task.completed && "opacity-60"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => toggleTask(task.id)}
                        className={cn(
                          "flex h-5 w-5 items-center justify-center rounded-full border-2 transition-colors",
                          task.completed
                            ? "border-chart-2 bg-chart-2"
                            : "border-muted-foreground hover:border-primary"
                        )}
                      >
                        {task.completed && <CheckCircle2 className="h-4 w-4 text-background" />}
                      </button>
                      <span
                        className={cn(
                          "font-medium text-foreground",
                          task.completed && "line-through"
                        )}
                      >
                        {task.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant="outline" className={getPriorityColor(task.priority)}>
                        {task.priority}
                      </Badge>
                      <span className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        {task.dueTime}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - AI Chat */}
        <div className="lg:col-span-1">
          <Card className="flex h-[600px] flex-col bg-card border-border">
            <CardHeader className="border-b border-border">
              <CardTitle className="flex items-center gap-2 text-foreground">
                <Sparkles className="h-5 w-5 text-primary" />
                AI Assistant
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col p-0">
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-4">
                  {messages.map((message, index) => (
                    <div
                      key={index}
                      className={cn(
                        "flex",
                        message.role === "user" ? "justify-end" : "justify-start"
                      )}
                    >
                      <div
                        className={cn(
                          "max-w-[85%] rounded-lg px-4 py-2 text-sm",
                          message.role === "user"
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-foreground"
                        )}
                      >
                        {message.content}
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
              <div className="border-t border-border p-4">
                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    handleSendMessage()
                  }}
                  className="flex gap-2"
                >
                  <Input
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    placeholder="Ask AIVA anything..."
                    className="flex-1 bg-background"
                  />
                  <Button type="submit" size="icon">
                    <Send className="h-4 w-4" />
                  </Button>
                </form>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
