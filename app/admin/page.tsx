"use client"

import { useState, useEffect, useCallback } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { VideoBackground } from "@/components/video-background"
import { 
  Lock, 
  LogOut, 
  CheckCircle, 
  XCircle, 
  Trash2, 
  Clock, 
  Star, 
  Upload, 
  FileText, 
  Image as ImageIcon,
  RefreshCw,
  Eye,
  Mail,
  MailOpen,
  Reply,
  Archive,
  Inbox,
  Calendar,
  User,
  Video
} from "lucide-react"

interface Recommendation {
  id: string
  name: string
  role: string
  company: string
  content: string
  rating: number
  status: "pending" | "approved" | "rejected"
  created_at: string
}

interface FileItem {
  pathname: string
  url: string
  size: number
  uploadedAt: string
  filename: string
}

interface Message {
  id: string
  name: string
  email: string
  subject: string | null
  message: string
  status: "unread" | "read" | "replied" | "archived"
  created_at: string
}

interface Meeting {
  id: string
  name: string
  email: string
  meeting_date: string
  meeting_time: string
  duration: number
  topic: string | null
  status: "pending" | "confirmed" | "cancelled" | "completed"
  created_at: string
}

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState("")
  const [authError, setAuthError] = useState("")
  const [activeTab, setActiveTab] = useState<"messages" | "meetings" | "recommendations" | "files">("messages")
  
  // Meetings state
  const [meetings, setMeetings] = useState<Meeting[]>([])
  const [loadingMeetings, setLoadingMeetings] = useState(false)
  const [meetingFilter, setMeetingFilter] = useState<"all" | "pending" | "confirmed" | "cancelled" | "completed">("all")
  
  // Messages state
  const [messages, setMessages] = useState<Message[]>([])
  const [loadingMessages, setLoadingMessages] = useState(false)
  const [messageFilter, setMessageFilter] = useState<"all" | "unread" | "read" | "replied" | "archived">("all")
  
  // Recommendations state
  const [recommendations, setRecommendations] = useState<Recommendation[]>([])
  const [loadingRecs, setLoadingRecs] = useState(false)
  const [filterStatus, setFilterStatus] = useState<"all" | "pending" | "approved" | "rejected">("all")
  
  // Files state
  const [files, setFiles] = useState<FileItem[]>([])
  const [loadingFiles, setLoadingFiles] = useState(false)
  const [uploading, setUploading] = useState(false)

  const getAuthHeaders = useCallback(() => ({
    "Authorization": `Bearer ${password}`,
    "Content-Type": "application/json",
  }), [password])

  const fetchMeetings = useCallback(async () => {
    setLoadingMeetings(true)
    try {
      const response = await fetch("/api/admin/meetings", {
        headers: getAuthHeaders(),
      })
      if (response.ok) {
        const data = await response.json()
        setMeetings(data.meetings || [])
      }
    } catch (error) {
      console.error("Error fetching meetings:", error)
    } finally {
      setLoadingMeetings(false)
    }
  }, [getAuthHeaders])

  const fetchMessages = useCallback(async () => {
    setLoadingMessages(true)
    try {
      const response = await fetch("/api/admin/messages", {
        headers: getAuthHeaders(),
      })
      if (response.ok) {
        const data = await response.json()
        setMessages(data.messages || [])
      }
    } catch (error) {
      console.error("Error fetching messages:", error)
    } finally {
      setLoadingMessages(false)
    }
  }, [getAuthHeaders])

  const fetchRecommendations = useCallback(async () => {
    setLoadingRecs(true)
    try {
      const response = await fetch("/api/admin/recommendations", {
        headers: getAuthHeaders(),
      })
      if (response.ok) {
        const data = await response.json()
        setRecommendations(data.recommendations || [])
      }
    } catch (error) {
      console.error("Error fetching recommendations:", error)
    } finally {
      setLoadingRecs(false)
    }
  }, [getAuthHeaders])

  const fetchFiles = useCallback(async () => {
    setLoadingFiles(true)
    try {
      const response = await fetch("/api/admin/files", {
        headers: getAuthHeaders(),
      })
      if (response.ok) {
        const data = await response.json()
        setFiles(data.files || [])
      }
    } catch (error) {
      console.error("Error fetching files:", error)
    } finally {
      setLoadingFiles(false)
    }
  }, [getAuthHeaders])

  useEffect(() => {
    if (isAuthenticated) {
      fetchMeetings()
      fetchMessages()
      fetchRecommendations()
      fetchFiles()
    }
  }, [isAuthenticated, fetchMeetings, fetchMessages, fetchRecommendations, fetchFiles])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setAuthError("")
    
    try {
      const response = await fetch("/api/admin/recommendations", {
        headers: {
          "Authorization": `Bearer ${password}`,
        },
      })
      
      if (response.ok) {
        setIsAuthenticated(true)
      } else {
        setAuthError("Invalid password")
      }
    } catch {
      setAuthError("Authentication failed")
    }
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setPassword("")
    setMeetings([])
    setMessages([])
    setRecommendations([])
    setFiles([])
  }

  const updateMeetingStatus = async (id: string, status: "pending" | "confirmed" | "cancelled" | "completed") => {
    try {
      const response = await fetch("/api/admin/meetings", {
        method: "PATCH",
        headers: getAuthHeaders(),
        body: JSON.stringify({ id, status }),
      })
      
      if (response.ok) {
        setMeetings(prev => 
          prev.map(mtg => mtg.id === id ? { ...mtg, status } : mtg)
        )
      }
    } catch (error) {
      console.error("Error updating meeting:", error)
    }
  }

  const deleteMeeting = async (id: string) => {
    if (!confirm("Are you sure you want to delete this meeting?")) return
    
    try {
      const response = await fetch(`/api/admin/meetings?id=${id}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
      })
      
      if (response.ok) {
        setMeetings(prev => prev.filter(mtg => mtg.id !== id))
      }
    } catch (error) {
      console.error("Error deleting meeting:", error)
    }
  }

  const updateMessageStatus = async (id: string, status: "unread" | "read" | "replied" | "archived") => {
    try {
      const response = await fetch("/api/admin/messages", {
        method: "PATCH",
        headers: getAuthHeaders(),
        body: JSON.stringify({ id, status }),
      })
      
      if (response.ok) {
        setMessages(prev => 
          prev.map(msg => msg.id === id ? { ...msg, status } : msg)
        )
      }
    } catch (error) {
      console.error("Error updating message:", error)
    }
  }

  const deleteMessage = async (id: string) => {
    if (!confirm("Are you sure you want to delete this message?")) return
    
    try {
      const response = await fetch(`/api/admin/messages?id=${id}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
      })
      
      if (response.ok) {
        setMessages(prev => prev.filter(msg => msg.id !== id))
      }
    } catch (error) {
      console.error("Error deleting message:", error)
    }
  }

  const updateRecommendationStatus = async (id: string, status: "approved" | "rejected") => {
    try {
      const response = await fetch("/api/admin/recommendations", {
        method: "PATCH",
        headers: getAuthHeaders(),
        body: JSON.stringify({ id, status }),
      })
      
      if (response.ok) {
        setRecommendations(prev => 
          prev.map(rec => rec.id === id ? { ...rec, status } : rec)
        )
      }
    } catch (error) {
      console.error("Error updating recommendation:", error)
    }
  }

  const deleteRecommendation = async (id: string) => {
    if (!confirm("Are you sure you want to delete this recommendation?")) return
    
    try {
      const response = await fetch("/api/admin/recommendations", {
        method: "DELETE",
        headers: getAuthHeaders(),
        body: JSON.stringify({ id }),
      })
      
      if (response.ok) {
        setRecommendations(prev => prev.filter(rec => rec.id !== id))
      }
    } catch (error) {
      console.error("Error deleting recommendation:", error)
    }
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    
    setUploading(true)
    try {
      const formData = new FormData()
      formData.append("file", file)
      
      const response = await fetch("/api/admin/files", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${password}`,
        },
        body: formData,
      })
      
      if (response.ok) {
        fetchFiles()
      }
    } catch (error) {
      console.error("Error uploading file:", error)
    } finally {
      setUploading(false)
      e.target.value = ""
    }
  }

  const deleteFile = async (url: string) => {
    if (!confirm("Are you sure you want to delete this file?")) return
    
    try {
      const response = await fetch("/api/admin/files", {
        method: "DELETE",
        headers: getAuthHeaders(),
        body: JSON.stringify({ url }),
      })
      
      if (response.ok) {
        setFiles(prev => prev.filter(f => f.url !== url))
      }
    } catch (error) {
      console.error("Error deleting file:", error)
    }
  }

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + " B"
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB"
    return (bytes / (1024 * 1024)).toFixed(1) + " MB"
  }

  const filteredMeetings = meetings.filter(mtg =>
    meetingFilter === "all" ? true : mtg.status === meetingFilter
  )

  const meetingCounts = {
    all: meetings.length,
    pending: meetings.filter(m => m.status === "pending").length,
    confirmed: meetings.filter(m => m.status === "confirmed").length,
    cancelled: meetings.filter(m => m.status === "cancelled").length,
    completed: meetings.filter(m => m.status === "completed").length,
  }

  const filteredMessages = messages.filter(msg =>
    messageFilter === "all" ? true : msg.status === messageFilter
  )

  const messageCounts = {
    all: messages.length,
    unread: messages.filter(m => m.status === "unread").length,
    read: messages.filter(m => m.status === "read").length,
    replied: messages.filter(m => m.status === "replied").length,
    archived: messages.filter(m => m.status === "archived").length,
  }

  const filteredRecommendations = recommendations.filter(rec => 
    filterStatus === "all" ? true : rec.status === filterStatus
  )

  const statusCounts = {
    all: recommendations.length,
    pending: recommendations.filter(r => r.status === "pending").length,
    approved: recommendations.filter(r => r.status === "approved").length,
    rejected: recommendations.filter(r => r.status === "rejected").length,
  }

  if (!isAuthenticated) {
    return (
      <div className="relative min-h-screen">
        <VideoBackground videoId="9HaU8NjH7bI" />
        <div className="relative z-10">
          <Navigation />
          <main className="pt-24 pb-16 min-h-screen flex items-center justify-center">
            <div className="bg-card/90 backdrop-blur-sm border border-border rounded-2xl p-8 max-w-md w-full mx-6">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Lock className="text-primary" size={32} />
                </div>
                <h1 className="text-2xl font-bold text-foreground mb-2">Admin Access</h1>
                <p className="text-muted-foreground text-sm">Enter your password to continue</p>
              </div>
              
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter admin password"
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
                {authError && (
                  <p className="text-red-500 text-sm text-center">{authError}</p>
                )}
                <button
                  type="submit"
                  className="w-full bg-primary text-primary-foreground py-3 px-6 rounded-lg font-medium hover:opacity-90 transition-opacity"
                >
                  Login
                </button>
              </form>
            </div>
          </main>
          <Footer />
        </div>
      </div>
    )
  }

  return (
    <div className="relative min-h-screen">
      <VideoBackground videoId="9HaU8NjH7bI" />
      <div className="relative z-10">
        <Navigation />
        <main className="pt-24 pb-16">
          {/* Header */}
          <section className="mx-auto max-w-6xl px-6 py-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Admin Dashboard</h1>
                <p className="text-muted-foreground">Manage recommendations and files</p>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:opacity-80 transition-opacity"
              >
                <LogOut size={18} />
                Logout
              </button>
            </div>

            {/* Tabs */}
            <div className="flex flex-wrap gap-2 mb-8">
              <button
                onClick={() => setActiveTab("messages")}
                className={`px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2 ${
                  activeTab === "messages"
                    ? "bg-primary text-primary-foreground"
                    : "bg-card/90 backdrop-blur-sm text-muted-foreground hover:text-foreground"
                }`}
              >
                <Inbox size={18} />
                Messages ({messages.length})
                {messageCounts.unread > 0 && (
                  <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                    {messageCounts.unread}
                  </span>
                )}
              </button>
              <button
                onClick={() => setActiveTab("meetings")}
                className={`px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2 ${
                  activeTab === "meetings"
                    ? "bg-primary text-primary-foreground"
                    : "bg-card/90 backdrop-blur-sm text-muted-foreground hover:text-foreground"
                }`}
              >
                <Calendar size={18} />
                Meetings ({meetings.length})
                {meetingCounts.pending > 0 && (
                  <span className="bg-yellow-500 text-white text-xs px-2 py-0.5 rounded-full">
                    {meetingCounts.pending}
                  </span>
                )}
              </button>
              <button
                onClick={() => setActiveTab("recommendations")}
                className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                  activeTab === "recommendations"
                    ? "bg-primary text-primary-foreground"
                    : "bg-card/90 backdrop-blur-sm text-muted-foreground hover:text-foreground"
                }`}
              >
                Recommendations ({recommendations.length})
              </button>
              <button
                onClick={() => setActiveTab("files")}
                className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                  activeTab === "files"
                    ? "bg-primary text-primary-foreground"
                    : "bg-card/90 backdrop-blur-sm text-muted-foreground hover:text-foreground"
                }`}
              >
                Files ({files.length})
              </button>
            </div>
          </section>

          {/* Meetings Tab */}
          {activeTab === "meetings" && (
            <section className="mx-auto max-w-6xl px-6">
              {/* Filter Bar */}
              <div className="bg-card/90 backdrop-blur-sm border border-border rounded-xl p-4 mb-6 flex flex-wrap items-center gap-4">
                <span className="text-sm text-muted-foreground">Filter:</span>
                {(["all", "pending", "confirmed", "cancelled", "completed"] as const).map((status) => (
                  <button
                    key={status}
                    onClick={() => setMeetingFilter(status)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      meetingFilter === status
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-secondary-foreground hover:opacity-80"
                    }`}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1)} ({meetingCounts[status]})
                  </button>
                ))}
                <button
                  onClick={fetchMeetings}
                  disabled={loadingMeetings}
                  className="ml-auto flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:opacity-80 transition-opacity disabled:opacity-50"
                >
                  <RefreshCw size={16} className={loadingMeetings ? "animate-spin" : ""} />
                  Refresh
                </button>
              </div>

              {/* Meetings List */}
              {loadingMeetings ? (
                <div className="text-center py-12 text-muted-foreground">Loading meetings...</div>
              ) : filteredMeetings.length === 0 ? (
                <div className="bg-card/90 backdrop-blur-sm border border-border rounded-xl p-12 text-center">
                  <Calendar className="mx-auto mb-4 text-muted-foreground" size={48} />
                  <p className="text-muted-foreground">No {meetingFilter === "all" ? "" : meetingFilter} meetings found</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredMeetings.map((mtg) => (
                    <div
                      key={mtg.id}
                      className={`bg-card/90 backdrop-blur-sm border rounded-xl p-6 ${
                        mtg.status === "pending" ? "border-yellow-500/50" : 
                        mtg.status === "confirmed" ? "border-green-500/50" : "border-border"
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                        <div className="flex items-start gap-3">
                          <div className={`p-2 rounded-lg ${
                            mtg.status === "pending" ? "bg-yellow-500/20" : 
                            mtg.status === "confirmed" ? "bg-green-500/20" : "bg-secondary"
                          }`}>
                            <Video className={
                              mtg.status === "pending" ? "text-yellow-400" : 
                              mtg.status === "confirmed" ? "text-green-400" : "text-muted-foreground"
                            } size={20} />
                          </div>
                          <div>
                            <h3 className="font-semibold text-foreground flex items-center gap-2">
                              <User size={16} />
                              {mtg.name}
                            </h3>
                            <a href={`mailto:${mtg.email}`} className="text-sm text-primary hover:underline">
                              {mtg.email}
                            </a>
                          </div>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          mtg.status === "pending" 
                            ? "bg-yellow-500/20 text-yellow-400"
                            : mtg.status === "confirmed"
                            ? "bg-green-500/20 text-green-400"
                            : mtg.status === "cancelled"
                            ? "bg-red-500/20 text-red-400"
                            : "bg-secondary text-secondary-foreground"
                        }`}>
                          {mtg.status}
                        </span>
                      </div>
                      
                      <div className="grid md:grid-cols-3 gap-4 mb-4">
                        <div className="flex items-center gap-2 text-sm">
                          <Calendar size={16} className="text-muted-foreground" />
                          <span className="text-foreground">{new Date(mtg.meeting_date).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Clock size={16} className="text-muted-foreground" />
                          <span className="text-foreground">{mtg.meeting_time}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <span className="text-muted-foreground">Duration:</span>
                          <span className="text-foreground">{mtg.duration} min</span>
                        </div>
                      </div>

                      {mtg.topic && (
                        <p className="text-muted-foreground text-sm mb-4">
                          <span className="font-medium text-foreground">Topic:</span> {mtg.topic}
                        </p>
                      )}
                      
                      <div className="flex flex-wrap items-center gap-2">
                        {mtg.status === "pending" && (
                          <>
                            <button
                              onClick={() => updateMeetingStatus(mtg.id, "confirmed")}
                              className="flex items-center gap-1 px-3 py-2 bg-green-500/20 text-green-400 rounded-lg text-sm hover:bg-green-500/30 transition-colors"
                            >
                              <CheckCircle size={16} />
                              Confirm
                            </button>
                            <button
                              onClick={() => updateMeetingStatus(mtg.id, "cancelled")}
                              className="flex items-center gap-1 px-3 py-2 bg-red-500/20 text-red-400 rounded-lg text-sm hover:bg-red-500/30 transition-colors"
                            >
                              <XCircle size={16} />
                              Cancel
                            </button>
                          </>
                        )}
                        {mtg.status === "confirmed" && (
                          <button
                            onClick={() => updateMeetingStatus(mtg.id, "completed")}
                            className="flex items-center gap-1 px-3 py-2 bg-primary/20 text-primary rounded-lg text-sm hover:bg-primary/30 transition-colors"
                          >
                            <CheckCircle size={16} />
                            Mark Completed
                          </button>
                        )}
                        <a
                          href={`mailto:${mtg.email}?subject=Meeting on ${new Date(mtg.meeting_date).toLocaleDateString()}`}
                          className="flex items-center gap-1 px-3 py-2 bg-secondary text-secondary-foreground rounded-lg text-sm hover:opacity-80 transition-opacity"
                        >
                          <Mail size={16} />
                          Email
                        </a>
                        <button
                          onClick={() => deleteMeeting(mtg.id)}
                          className="flex items-center gap-1 px-3 py-2 bg-red-500/20 text-red-400 rounded-lg text-sm hover:bg-red-500/30 transition-colors"
                        >
                          <Trash2 size={16} />
                          Delete
                        </button>
                        <span className="ml-auto text-xs text-muted-foreground">
                          Requested: {new Date(mtg.created_at).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* Messages Tab */}
          {activeTab === "messages" && (
            <section className="mx-auto max-w-6xl px-6">
              {/* Filter Bar */}
              <div className="bg-card/90 backdrop-blur-sm border border-border rounded-xl p-4 mb-6 flex flex-wrap items-center gap-4">
                <span className="text-sm text-muted-foreground">Filter:</span>
                {(["all", "unread", "read", "replied", "archived"] as const).map((status) => (
                  <button
                    key={status}
                    onClick={() => setMessageFilter(status)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      messageFilter === status
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-secondary-foreground hover:opacity-80"
                    }`}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1)} ({messageCounts[status]})
                  </button>
                ))}
                <button
                  onClick={fetchMessages}
                  disabled={loadingMessages}
                  className="ml-auto flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:opacity-80 transition-opacity disabled:opacity-50"
                >
                  <RefreshCw size={16} className={loadingMessages ? "animate-spin" : ""} />
                  Refresh
                </button>
              </div>

              {/* Messages List */}
              {loadingMessages ? (
                <div className="text-center py-12 text-muted-foreground">Loading messages...</div>
              ) : filteredMessages.length === 0 ? (
                <div className="bg-card/90 backdrop-blur-sm border border-border rounded-xl p-12 text-center">
                  <Inbox className="mx-auto mb-4 text-muted-foreground" size={48} />
                  <p className="text-muted-foreground">No {messageFilter === "all" ? "" : messageFilter} messages found</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredMessages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`bg-card/90 backdrop-blur-sm border rounded-xl p-6 ${
                        msg.status === "unread" ? "border-primary/50" : "border-border"
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                        <div className="flex items-start gap-3">
                          <div className={`p-2 rounded-lg ${msg.status === "unread" ? "bg-primary/20" : "bg-secondary"}`}>
                            {msg.status === "unread" ? (
                              <Mail className="text-primary" size={20} />
                            ) : msg.status === "replied" ? (
                              <Reply className="text-green-400" size={20} />
                            ) : msg.status === "archived" ? (
                              <Archive className="text-muted-foreground" size={20} />
                            ) : (
                              <MailOpen className="text-muted-foreground" size={20} />
                            )}
                          </div>
                          <div>
                            <h3 className="font-semibold text-foreground">{msg.name}</h3>
                            <a href={`mailto:${msg.email}`} className="text-sm text-primary hover:underline">
                              {msg.email}
                            </a>
                          </div>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          msg.status === "unread" 
                            ? "bg-primary/20 text-primary"
                            : msg.status === "replied"
                            ? "bg-green-500/20 text-green-400"
                            : msg.status === "archived"
                            ? "bg-muted text-muted-foreground"
                            : "bg-secondary text-secondary-foreground"
                        }`}>
                          {msg.status}
                        </span>
                      </div>
                      
                      {msg.subject && (
                        <p className="font-medium text-foreground mb-2">{msg.subject}</p>
                      )}
                      <p className="text-muted-foreground text-sm mb-4 whitespace-pre-wrap">{msg.message}</p>
                      
                      <div className="flex flex-wrap items-center gap-2">
                        {msg.status === "unread" && (
                          <button
                            onClick={() => updateMessageStatus(msg.id, "read")}
                            className="flex items-center gap-1 px-3 py-2 bg-secondary text-secondary-foreground rounded-lg text-sm hover:opacity-80 transition-opacity"
                          >
                            <MailOpen size={16} />
                            Mark Read
                          </button>
                        )}
                        {msg.status !== "replied" && (
                          <a
                            href={`mailto:${msg.email}?subject=Re: ${msg.subject || "Your message"}`}
                            onClick={() => updateMessageStatus(msg.id, "replied")}
                            className="flex items-center gap-1 px-3 py-2 bg-green-500/20 text-green-400 rounded-lg text-sm hover:bg-green-500/30 transition-colors"
                          >
                            <Reply size={16} />
                            Reply
                          </a>
                        )}
                        {msg.status !== "archived" && (
                          <button
                            onClick={() => updateMessageStatus(msg.id, "archived")}
                            className="flex items-center gap-1 px-3 py-2 bg-secondary text-secondary-foreground rounded-lg text-sm hover:opacity-80 transition-opacity"
                          >
                            <Archive size={16} />
                            Archive
                          </button>
                        )}
                        <button
                          onClick={() => deleteMessage(msg.id)}
                          className="flex items-center gap-1 px-3 py-2 bg-red-500/20 text-red-400 rounded-lg text-sm hover:bg-red-500/30 transition-colors"
                        >
                          <Trash2 size={16} />
                          Delete
                        </button>
                        <span className="ml-auto text-xs text-muted-foreground">
                          {new Date(msg.created_at).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* Recommendations Tab */}
          {activeTab === "recommendations" && (
            <section className="mx-auto max-w-6xl px-6">
              {/* Filter Bar */}
              <div className="bg-card/90 backdrop-blur-sm border border-border rounded-xl p-4 mb-6 flex flex-wrap items-center gap-4">
                <span className="text-sm text-muted-foreground">Filter:</span>
                {(["all", "pending", "approved", "rejected"] as const).map((status) => (
                  <button
                    key={status}
                    onClick={() => setFilterStatus(status)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      filterStatus === status
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-secondary-foreground hover:opacity-80"
                    }`}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1)} ({statusCounts[status]})
                  </button>
                ))}
                <button
                  onClick={fetchRecommendations}
                  disabled={loadingRecs}
                  className="ml-auto flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:opacity-80 transition-opacity disabled:opacity-50"
                >
                  <RefreshCw size={16} className={loadingRecs ? "animate-spin" : ""} />
                  Refresh
                </button>
              </div>

              {/* Recommendations List */}
              {loadingRecs ? (
                <div className="text-center py-12 text-muted-foreground">Loading recommendations...</div>
              ) : filteredRecommendations.length === 0 ? (
                <div className="bg-card/90 backdrop-blur-sm border border-border rounded-xl p-12 text-center">
                  <Clock className="mx-auto mb-4 text-muted-foreground" size={48} />
                  <p className="text-muted-foreground">No {filterStatus === "all" ? "" : filterStatus} recommendations found</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredRecommendations.map((rec) => (
                    <div
                      key={rec.id}
                      className="bg-card/90 backdrop-blur-sm border border-border rounded-xl p-6"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                        <div>
                          <h3 className="font-semibold text-foreground">{rec.name}</h3>
                          <p className="text-sm text-muted-foreground">{rec.role} at {rec.company}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            rec.status === "approved" 
                              ? "bg-green-500/20 text-green-400"
                              : rec.status === "rejected"
                              ? "bg-red-500/20 text-red-400"
                              : "bg-yellow-500/20 text-yellow-400"
                          }`}>
                            {rec.status}
                          </span>
                          <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                size={14}
                                className={i < rec.rating ? "text-yellow-400 fill-yellow-400" : "text-muted-foreground"}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                      
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-3">{rec.content}</p>
                      
                      <div className="flex flex-wrap items-center gap-2">
                        {rec.status !== "approved" && (
                          <button
                            onClick={() => updateRecommendationStatus(rec.id, "approved")}
                            className="flex items-center gap-1 px-3 py-2 bg-green-500/20 text-green-400 rounded-lg text-sm hover:bg-green-500/30 transition-colors"
                          >
                            <CheckCircle size={16} />
                            Approve
                          </button>
                        )}
                        {rec.status !== "rejected" && (
                          <button
                            onClick={() => updateRecommendationStatus(rec.id, "rejected")}
                            className="flex items-center gap-1 px-3 py-2 bg-red-500/20 text-red-400 rounded-lg text-sm hover:bg-red-500/30 transition-colors"
                          >
                            <XCircle size={16} />
                            Reject
                          </button>
                        )}
                        <button
                          onClick={() => deleteRecommendation(rec.id)}
                          className="flex items-center gap-1 px-3 py-2 bg-secondary text-secondary-foreground rounded-lg text-sm hover:opacity-80 transition-opacity"
                        >
                          <Trash2 size={16} />
                          Delete
                        </button>
                        <span className="ml-auto text-xs text-muted-foreground">
                          {new Date(rec.created_at).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* Files Tab */}
          {activeTab === "files" && (
            <section className="mx-auto max-w-6xl px-6">
              {/* Upload Bar */}
              <div className="bg-card/90 backdrop-blur-sm border border-border rounded-xl p-4 mb-6 flex flex-wrap items-center gap-4">
                <label className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg cursor-pointer hover:opacity-90 transition-opacity">
                  <Upload size={18} />
                  {uploading ? "Uploading..." : "Upload File"}
                  <input
                    type="file"
                    onChange={handleFileUpload}
                    disabled={uploading}
                    className="hidden"
                  />
                </label>
                <button
                  onClick={fetchFiles}
                  disabled={loadingFiles}
                  className="flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:opacity-80 transition-opacity disabled:opacity-50"
                >
                  <RefreshCw size={16} className={loadingFiles ? "animate-spin" : ""} />
                  Refresh
                </button>
              </div>

              {/* Files List */}
              {loadingFiles ? (
                <div className="text-center py-12 text-muted-foreground">Loading files...</div>
              ) : files.length === 0 ? (
                <div className="bg-card/90 backdrop-blur-sm border border-border rounded-xl p-12 text-center">
                  <FileText className="mx-auto mb-4 text-muted-foreground" size={48} />
                  <p className="text-muted-foreground">No files uploaded yet</p>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {files.map((file) => (
                    <div
                      key={file.pathname}
                      className="bg-card/90 backdrop-blur-sm border border-border rounded-xl p-4"
                    >
                      <div className="flex items-start gap-3 mb-3">
                        <div className="p-2 bg-primary/10 rounded-lg">
                          {file.filename.match(/\.(jpg|jpeg|png|gif|webp)$/i) ? (
                            <ImageIcon className="text-primary" size={20} />
                          ) : (
                            <FileText className="text-primary" size={20} />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-foreground text-sm truncate">{file.filename}</p>
                          <p className="text-xs text-muted-foreground">{formatFileSize(file.size)}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <a
                          href={`/api/file?pathname=${encodeURIComponent(file.pathname)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 px-3 py-2 bg-secondary text-secondary-foreground rounded-lg text-sm hover:opacity-80 transition-opacity"
                        >
                          <Eye size={14} />
                          View
                        </a>
                        <button
                          onClick={() => deleteFile(file.url)}
                          className="flex items-center gap-1 px-3 py-2 bg-red-500/20 text-red-400 rounded-lg text-sm hover:bg-red-500/30 transition-colors"
                        >
                          <Trash2 size={14} />
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}
        </main>
        <Footer />
      </div>
    </div>
  )
}
