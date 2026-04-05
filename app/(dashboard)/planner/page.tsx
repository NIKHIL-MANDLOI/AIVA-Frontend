"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  Plus,
  BookOpen,
} from "lucide-react"
import { cn } from "@/lib/utils"

type StudySession = {
  id: number
  title: string
  subject: string
  date: string
  startTime: string
  endTime: string
  color: string
}

const subjectColors: Record<string, string> = {
  Math: "bg-chart-1/20 text-chart-1 border-chart-1/30",
  Physics: "bg-chart-4/20 text-chart-4 border-chart-4/30",
  Chemistry: "bg-chart-2/20 text-chart-2 border-chart-2/30",
  English: "bg-chart-3/20 text-chart-3 border-chart-3/30",
  History: "bg-chart-5/20 text-chart-5 border-chart-5/30",
  "Computer Science": "bg-primary/20 text-primary border-primary/30",
}

const initialSessions: StudySession[] = [
  { id: 1, title: "Calculus Review", subject: "Math", date: "2024-01-15", startTime: "09:00", endTime: "11:00", color: "chart-1" },
  { id: 2, title: "Physics Problems", subject: "Physics", date: "2024-01-15", startTime: "14:00", endTime: "16:00", color: "chart-4" },
  { id: 3, title: "Essay Writing", subject: "English", date: "2024-01-16", startTime: "10:00", endTime: "12:00", color: "chart-3" },
  { id: 4, title: "Coding Practice", subject: "Computer Science", date: "2024-01-17", startTime: "15:00", endTime: "18:00", color: "primary" },
  { id: 5, title: "Lab Prep", subject: "Chemistry", date: "2024-01-18", startTime: "09:00", endTime: "11:00", color: "chart-2" },
]

const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
]

export default function PlannerPage() {
  const [sessions, setSessions] = useState<StudySession[]>(initialSessions)
  const [currentDate, setCurrentDate] = useState(new Date(2024, 0, 15)) // January 2024
  const [selectedDate, setSelectedDate] = useState<string | null>("2024-01-15")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [newSession, setNewSession] = useState({
    title: "",
    subject: "",
    startTime: "",
    endTime: "",
  })

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDay = firstDay.getDay()

    const days = []
    
    // Previous month days
    const prevMonthLastDay = new Date(year, month, 0).getDate()
    for (let i = startingDay - 1; i >= 0; i--) {
      days.push({
        date: new Date(year, month - 1, prevMonthLastDay - i),
        isCurrentMonth: false,
      })
    }

    // Current month days
    for (let i = 1; i <= daysInMonth; i++) {
      days.push({
        date: new Date(year, month, i),
        isCurrentMonth: true,
      })
    }

    // Next month days
    const remainingDays = 42 - days.length
    for (let i = 1; i <= remainingDays; i++) {
      days.push({
        date: new Date(year, month + 1, i),
        isCurrentMonth: false,
      })
    }

    return days
  }

  const formatDate = (date: Date) => {
    return date.toISOString().split("T")[0]
  }

  const getSessionsForDate = (dateStr: string) => {
    return sessions.filter(session => session.date === dateStr)
  }

  const navigateMonth = (direction: number) => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + direction, 1))
  }

  const addSession = () => {
    if (!newSession.title.trim() || !selectedDate) return

    const session: StudySession = {
      id: Date.now(),
      title: newSession.title,
      subject: newSession.subject || "General",
      date: selectedDate,
      startTime: newSession.startTime || "09:00",
      endTime: newSession.endTime || "10:00",
      color: "primary",
    }

    setSessions([...sessions, session])
    setNewSession({ title: "", subject: "", startTime: "", endTime: "" })
    setIsDialogOpen(false)
  }

  const selectedDateSessions = selectedDate ? getSessionsForDate(selectedDate) : []
  const totalHoursThisWeek = sessions.reduce((acc, session) => {
    const start = parseInt(session.startTime.split(":")[0])
    const end = parseInt(session.endTime.split(":")[0])
    return acc + (end - start)
  }, 0)

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Study Planner</h1>
          <p className="text-muted-foreground">Schedule and organize your study sessions</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Add Session
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Add Study Session</DialogTitle>
              <DialogDescription>
                Schedule a new study session for {selectedDate || "the selected date"}.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="session-title">Session Title</Label>
                <Input
                  id="session-title"
                  value={newSession.title}
                  onChange={(e) => setNewSession({ ...newSession, title: e.target.value })}
                  placeholder="e.g., Calculus Review"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="subject">Subject</Label>
                <Select
                  value={newSession.subject}
                  onValueChange={(value) => setNewSession({ ...newSession, subject: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select subject" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.keys(subjectColors).map((subject) => (
                      <SelectItem key={subject} value={subject}>
                        {subject}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="start-time">Start Time</Label>
                  <Input
                    id="start-time"
                    type="time"
                    value={newSession.startTime}
                    onChange={(e) => setNewSession({ ...newSession, startTime: e.target.value })}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="end-time">End Time</Label>
                  <Input
                    id="end-time"
                    type="time"
                    value={newSession.endTime}
                    onChange={(e) => setNewSession({ ...newSession, endTime: e.target.value })}
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={addSession}>Add Session</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-card border-border">
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/20">
              <Calendar className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Sessions This Week</p>
              <p className="text-2xl font-bold text-foreground">{sessions.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-chart-2/20">
              <Clock className="h-6 w-6 text-chart-2" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Hours</p>
              <p className="text-2xl font-bold text-foreground">{totalHoursThisWeek}h</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-chart-4/20">
              <BookOpen className="h-6 w-6 text-chart-4" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Subjects</p>
              <p className="text-2xl font-bold text-foreground">
                {new Set(sessions.map(s => s.subject)).size}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Calendar and Schedule */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Calendar */}
        <Card className="bg-card border-border lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-foreground">
              <Calendar className="h-5 w-5 text-primary" />
              {months[currentDate.getMonth()]} {currentDate.getFullYear()}
            </CardTitle>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon" onClick={() => navigateMonth(-1)}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon" onClick={() => navigateMonth(1)}>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {/* Days of week header */}
            <div className="grid grid-cols-7 gap-1 mb-2">
              {daysOfWeek.map((day) => (
                <div key={day} className="p-2 text-center text-sm font-medium text-muted-foreground">
                  {day}
                </div>
              ))}
            </div>
            {/* Calendar grid */}
            <div className="grid grid-cols-7 gap-1">
              {getDaysInMonth(currentDate).map((day, index) => {
                const dateStr = formatDate(day.date)
                const daySessions = getSessionsForDate(dateStr)
                const isSelected = selectedDate === dateStr
                const isToday = dateStr === "2024-01-15" // Mock today

                return (
                  <button
                    key={index}
                    onClick={() => setSelectedDate(dateStr)}
                    className={cn(
                      "relative flex min-h-[80px] flex-col items-start rounded-lg border p-2 text-left transition-all hover:border-primary/50",
                      day.isCurrentMonth
                        ? "bg-background border-border"
                        : "bg-muted/30 border-border/50 text-muted-foreground",
                      isSelected && "border-primary bg-primary/5",
                      isToday && "ring-2 ring-primary/50"
                    )}
                  >
                    <span
                      className={cn(
                        "text-sm font-medium",
                        isToday && "rounded-full bg-primary px-2 py-0.5 text-primary-foreground"
                      )}
                    >
                      {day.date.getDate()}
                    </span>
                    <div className="mt-1 flex flex-col gap-1 w-full">
                      {daySessions.slice(0, 2).map((session) => (
                        <div
                          key={session.id}
                          className={cn(
                            "truncate rounded px-1 py-0.5 text-[10px] font-medium",
                            subjectColors[session.subject] || "bg-primary/20 text-primary"
                          )}
                        >
                          {session.title}
                        </div>
                      ))}
                      {daySessions.length > 2 && (
                        <span className="text-[10px] text-muted-foreground">
                          +{daySessions.length - 2} more
                        </span>
                      )}
                    </div>
                  </button>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Day Schedule */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <Clock className="h-5 w-5 text-primary" />
              {selectedDate ? new Date(selectedDate + "T00:00:00").toLocaleDateString("en-US", {
                weekday: "long",
                month: "short",
                day: "numeric",
              }) : "Select a date"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {selectedDateSessions.length === 0 ? (
              <div className="py-8 text-center text-muted-foreground">
                <Calendar className="mx-auto h-12 w-12 mb-2 opacity-50" />
                <p>No sessions scheduled</p>
                <p className="text-sm">Click &quot;Add Session&quot; to create one</p>
              </div>
            ) : (
              <div className="space-y-3">
                {selectedDateSessions.map((session) => (
                  <div
                    key={session.id}
                    className="rounded-lg border border-border bg-background p-4"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-medium text-foreground">{session.title}</h4>
                        <Badge
                          variant="outline"
                          className={cn("mt-1", subjectColors[session.subject])}
                        >
                          {session.subject}
                        </Badge>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-foreground">
                          {session.startTime} - {session.endTime}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {parseInt(session.endTime) - parseInt(session.startTime)} hours
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
