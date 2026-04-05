"use client"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Send,
  Sparkles,
  User,
  Brain,
  Lightbulb,
  BookOpen,
  Calculator,
  FileText,
  Trash2,
} from "lucide-react"
import { cn } from "@/lib/utils"

type Message = {
  id: number
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

const suggestionPrompts = [
  { icon: Calculator, text: "Help me solve a math problem" },
  { icon: BookOpen, text: "Explain a concept from my notes" },
  { icon: FileText, text: "Help me write an essay outline" },
  { icon: Lightbulb, text: "Give me study tips for exams" },
]

const initialMessages: Message[] = [
  {
    id: 1,
    role: "assistant",
    content: "Hello! I'm AIVA, your AI-powered study assistant. I can help you with:\n\n• Explaining difficult concepts\n• Solving math and science problems\n• Creating study plans\n• Writing and editing essays\n• Generating practice questions\n\nHow can I help you study smarter today?",
    timestamp: new Date(),
  },
]

// Simulated AI responses based on keywords
function generateResponse(input: string): string {
  const lowered = input.toLowerCase()
  
  if (lowered.includes("math") || lowered.includes("calculus") || lowered.includes("equation")) {
    return "I'd be happy to help with math! To solve this problem, let's break it down step by step:\n\n1. First, identify what type of problem this is\n2. Apply the relevant formulas or techniques\n3. Work through the calculations carefully\n4. Verify your answer\n\nCould you share the specific problem you're working on? I can walk you through the solution process."
  }
  
  if (lowered.includes("essay") || lowered.includes("writing") || lowered.includes("outline")) {
    return "Great! Let me help you structure your essay. Here's a solid outline format:\n\n**Introduction**\n- Hook to grab attention\n- Background context\n- Thesis statement\n\n**Body Paragraphs (3-4)**\n- Topic sentence\n- Evidence/examples\n- Analysis\n- Transition\n\n**Conclusion**\n- Restate thesis\n- Summarize key points\n- Final thought\n\nWhat's your essay topic? I can help you develop specific points for each section."
  }
  
  if (lowered.includes("study") || lowered.includes("tips") || lowered.includes("exam")) {
    return "Here are my top study strategies for effective exam preparation:\n\n📚 **Active Recall**: Test yourself instead of re-reading\n⏰ **Spaced Repetition**: Review material at increasing intervals\n🎯 **Pomodoro Technique**: Study for 25 minutes, break for 5\n📝 **Practice Problems**: Work through past exams\n🧠 **Teach Others**: Explaining concepts reinforces learning\n\nBased on your study patterns, I notice you're most focused around 2-4 PM. Try scheduling your hardest subjects during this peak time!"
  }
  
  if (lowered.includes("physics") || lowered.includes("science")) {
    return "Physics can be challenging but fascinating! Let me help you understand the concept:\n\n**Key Principles to Remember:**\n1. Always start with the fundamental laws\n2. Draw diagrams to visualize the problem\n3. Identify known and unknown variables\n4. Choose the right equation\n5. Check units for consistency\n\nWhat specific physics topic or problem are you working on?"
  }
  
  if (lowered.includes("explain") || lowered.includes("concept") || lowered.includes("understand")) {
    return "I'd love to explain that concept! The best way to truly understand something is through the Feynman Technique:\n\n1. **Identify** the concept you want to learn\n2. **Explain** it in simple terms, as if teaching a beginner\n3. **Identify gaps** in your explanation\n4. **Review** and simplify further\n\nTell me which concept is giving you trouble, and I'll break it down in an easy-to-understand way with examples!"
  }
  
  return "That's a great question! Let me help you with that.\n\nBased on what you've asked, here's my recommendation:\n\n1. Break the problem into smaller parts\n2. Identify what you already know\n3. Connect new information to existing knowledge\n4. Practice with similar examples\n\nCan you tell me more about what specifically you'd like help with? The more details you provide, the better I can assist you!"
}

export default function AIAssistantPage() {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const handleSend = async (text?: string) => {
    const messageText = text || input
    if (!messageText.trim()) return

    const userMessage: Message = {
      id: Date.now(),
      role: "user",
      content: messageText,
      timestamp: new Date(),
    }

    setMessages(prev => [...prev, userMessage])
    setInput("")
    setIsTyping(true)

    // Simulate AI response delay
    setTimeout(() => {
      const response = generateResponse(messageText)
      const assistantMessage: Message = {
        id: Date.now() + 1,
        role: "assistant",
        content: response,
        timestamp: new Date(),
      }
      setMessages(prev => [...prev, assistantMessage])
      setIsTyping(false)
    }, 1000 + Math.random() * 1000)
  }

  const clearChat = () => {
    setMessages(initialMessages)
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })
  }

  return (
    <div className="flex h-[calc(100vh-7rem)] flex-col gap-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">AI Assistant</h1>
          <p className="text-muted-foreground">Get help with your studies from AIVA</p>
        </div>
        <Button variant="outline" onClick={clearChat} className="gap-2">
          <Trash2 className="h-4 w-4" />
          Clear Chat
        </Button>
      </div>

      <div className="grid flex-1 gap-6 lg:grid-cols-4">
        {/* Chat Area */}
        <Card className="flex flex-col bg-card border-border lg:col-span-3">
          <CardHeader className="border-b border-border">
            <CardTitle className="flex items-center gap-2 text-foreground">
              <Sparkles className="h-5 w-5 text-primary" />
              Chat with AIVA
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col p-0">
            {/* Messages */}
            <ScrollArea className="flex-1 p-4" ref={scrollRef}>
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={cn(
                      "flex gap-3",
                      message.role === "user" && "flex-row-reverse"
                    )}
                  >
                    <Avatar className="h-8 w-8 shrink-0">
                      <AvatarFallback
                        className={cn(
                          message.role === "assistant"
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground"
                        )}
                      >
                        {message.role === "assistant" ? (
                          <Brain className="h-4 w-4" />
                        ) : (
                          <User className="h-4 w-4" />
                        )}
                      </AvatarFallback>
                    </Avatar>
                    <div
                      className={cn(
                        "flex max-w-[75%] flex-col gap-1",
                        message.role === "user" && "items-end"
                      )}
                    >
                      <div
                        className={cn(
                          "rounded-lg px-4 py-3 text-sm",
                          message.role === "user"
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-foreground"
                        )}
                      >
                        <p className="whitespace-pre-wrap">{message.content}</p>
                      </div>
                      <span className="text-[10px] text-muted-foreground">
                        {formatTime(message.timestamp)}
                      </span>
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex gap-3">
                    <Avatar className="h-8 w-8 shrink-0">
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        <Brain className="h-4 w-4" />
                      </AvatarFallback>
                    </Avatar>
                    <div className="rounded-lg bg-muted px-4 py-3">
                      <div className="flex gap-1">
                        <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.3s]" />
                        <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.15s]" />
                        <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground" />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>

            {/* Input Area */}
            <div className="border-t border-border p-4">
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  handleSend()
                }}
                className="flex gap-2"
              >
                <Input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask AIVA anything about your studies..."
                  className="flex-1 bg-background"
                  disabled={isTyping}
                />
                <Button type="submit" disabled={isTyping || !input.trim()}>
                  <Send className="h-4 w-4" />
                </Button>
              </form>
            </div>
          </CardContent>
        </Card>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Prompts */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-foreground">
                Quick Prompts
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {suggestionPrompts.map((prompt, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="w-full justify-start gap-2 text-left text-sm"
                  onClick={() => handleSend(prompt.text)}
                  disabled={isTyping}
                >
                  <prompt.icon className="h-4 w-4 shrink-0 text-primary" />
                  <span className="truncate">{prompt.text}</span>
                </Button>
              ))}
            </CardContent>
          </Card>

          {/* AI Capabilities */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-foreground">
                AIVA Can Help With
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-chart-2" />
                  Math & Science Problems
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-chart-2" />
                  Essay Writing & Editing
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-chart-2" />
                  Concept Explanations
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-chart-2" />
                  Study Plans & Tips
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-chart-2" />
                  Practice Questions
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-chart-2" />
                  Research Assistance
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Stats */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-foreground">
                Chat Stats
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Messages</span>
                  <span className="font-medium text-foreground">{messages.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Session Time</span>
                  <span className="font-medium text-foreground">Active</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
