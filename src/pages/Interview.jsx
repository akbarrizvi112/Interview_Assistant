import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import {
  Box,
  Container,
  Typography,
  Button,
  Card,
  CardContent,
  Grid,
  Chip,
  Paper,
  LinearProgress,
  IconButton,
  Avatar,
} from "@mui/material"
import { FiberManualRecord, Mic, Videocam, Settings, SmartToy, CheckCircle, Warning, Star } from "@mui/icons-material"
import useInterview  from "../context/InterviewContext"
import Navbar from "../components/Navbar"
import Webcam from "react-webcam"
const Interview = () => {
  const navigate = useNavigate()
  const { updateAnalysisData, updateResultData } = useInterview()
  const [isRecording, setIsRecording] = useState(false)
  const [timeLeft, setTimeLeft] = useState(1800)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [waveform, setWaveform] = useState(Array(25).fill(20))
  const [questionsAnswered, setQuestionsAnswered] = useState(3)
  const [totalQuestions] = useState(8)

  const [metrics, setMetrics] = useState({
    confidence: 87,
    eyeContact: 92,
    bodyLanguage: 78,
    speechClarity: 85,
  })

  const [liveInsights, setLiveInsights] = useState([
    { type: "success", title: "Great posture!", description: "Maintain this body position", icon: CheckCircle },
    { type: "warning", title: "Try to slow down", description: "Speaking pace is slightly fast", icon: Warning },
    { type: "info", title: "Excellent examples", description: "Using specific scenarios", icon: Star },
  ])

  const questions = [
    "Tell me about a challenging project you worked on and how you overcame the obstacles?",
    "Describe your experience with team leadership and conflict resolution.",
    "How do you stay updated with the latest technologies in your field?",
  ]

  useEffect(() => {
    setIsRecording(true)

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          handleEndInterview()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    const waveInterval = setInterval(() => {
      setWaveform(
        Array(25)
          .fill(0)
          .map(() => Math.random() * 70 + 10),
      )
    }, 100)

    return () => {
      clearInterval(timer)
      clearInterval(waveInterval)
    }
  }, [])

  const handleEndInterview = () => {
    updateAnalysisData(metrics)
    const overallScore = Math.round(
      (metrics.confidence + metrics.eyeContact + metrics.bodyLanguage + metrics.speechClarity) / 4,
    )
    updateResultData({
      overallScore: 85,
      confidenceScore: 87,
      communicationScore: 82,
      technicalScore: 85,
      strengths: [
        "Excellent eye contact throughout",
        "Clear and confident voice projection",
        "Used specific examples effectively",
        "Professional body language",
      ],
      improvements: [
        'Reduce filler words ("um", "like")',
        "Slow down speaking pace slightly",
        "Add more pauses between thoughts",
      ],
      recommendations: [
        "Practice answering with STAR method",
        "Work on technical terminology",
        "Prepare more industry examples",
      ],
    })
    navigate("/result")
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const getInsightColor = (type) => {
    switch (type) {
      case "success":
        return "#10b981"
      case "warning":
        return "#f59e0b"
      case "info":
        return "#6366f1"
      default:
        return "#6366f1"
    }
  }

  return (
    <Box sx={{ minHeight: "100vh", background: "#0f172a" }}>
      <Navbar />

      <Container maxWidth="xl" sx={{ py: 3 }}>
        <Grid container spacing={3}>
          {/* Main Interview Area */}
          <Grid item xs={12} lg={8}>
            {/* AI Interviewer Card */}
            <Card
              sx={{
                mb: 3,
                background: "rgba(30, 41, 59, 0.8)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(99, 102, 241, 0.2)",
              }}
            >
              <CardContent>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <Avatar
                      sx={{
                        width: 48,
                        height: 48,
                        background: "linear-gradient(135deg, #6366f1 0%, #a855f7 100%)",
                      }}
                    >
                      <SmartToy />
                    </Avatar>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 600 }}>
                        AI Interviewer
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Senior Technical Recruiter
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <Chip
                      label="Live"
                      size="small"
                      icon={<FiberManualRecord sx={{ fontSize: 12, animation: "pulse 2s ease-in-out infinite" }} />}
                      sx={{
                        background: "rgba(16, 185, 129, 0.2)",
                        color: "#10b981",
                        fontWeight: 600,
                      }}
                    />
                    <Typography variant="h6" sx={{ fontFamily: "monospace", fontWeight: 700 }}>
                      {formatTime(timeLeft)}
                    </Typography>
                  </Box>
                </Box>

                {/* Video Feed Placeholder */}
                <Box
                  sx={{
                    width: "100%",
                    height: 390,
                    background: "linear-gradient(135deg, #1e293b 0%, #334155 100%)",
                    borderRadius: 3,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mb: 3,
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                 
                     <Webcam/>
                
                </Box>
                

                {/* Current Question */}
                <Paper
                  elevation={0}
                  sx={{
                    p: 3,
                    mb: 3,
                    background: "rgba(99, 102, 241, 0.1)",
                    border: "1px solid rgba(99, 102, 241, 0.3)",
                    borderRadius: 2,
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "flex-start", gap: 2 }}>
                    <SmartToy sx={{ color: "#a855f7", mt: 0.5 }} />
                    <Typography variant="body1" sx={{ fontSize: "1.1rem", lineHeight: 1.8, flex: 1 }}>
                      "{questions[currentQuestion]}"
                    </Typography>
                  </Box>
                </Paper>

                {/* Voice Waveform */}
                <Box
                  sx={{
                    display: "flex",
                    gap: 0.5,
                    justifyContent: "center",
                    alignItems: "flex-end",
                    height: 60,
                    mb: 2,
                  }}
                >
                  {waveform.map((height, index) => (
                    <Box
                      key={index}
                      sx={{
                        width: 4,
                        height: `${height}%`,
                        background: "linear-gradient(180deg, #6366f1 0%, #a855f7 100%)",
                        borderRadius: 1,
                        transition: "height 0.1s ease",
                      }}
                    />
                  ))}
                </Box>

                {/* Control Buttons */}
                <Box sx={{ display: "flex", gap: 2, justifyContent: "center" }}>
                  <IconButton
                    sx={{
                      width: 48,
                      height: 48,
                      background: "rgba(99, 102, 241, 0.2)",
                      "&:hover": { background: "rgba(99, 102, 241, 0.3)" },
                    }}
                  >
                    <Mic />
                  </IconButton>
                  <IconButton
                    sx={{
                      width: 48,
                      height: 48,
                      background: "rgba(99, 102, 241, 0.2)",
                      "&:hover": { background: "rgba(99, 102, 241, 0.3)" },
                    }}
                  >
                    <Videocam />
                  </IconButton>
                  <IconButton
                    sx={{
                      width: 48,
                      height: 48,
                      background: "rgba(99, 102, 241, 0.2)",
                      "&:hover": { background: "rgba(99, 102, 241, 0.3)" },
                    }}
                  >
                    <Settings />
                  </IconButton>
                  <Button variant="contained" color="error" onClick={handleEndInterview} sx={{ px: 4, ml: 2 }}>
                    End Interview
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Right Sidebar */}
          <Grid item xs={12} lg={4}>
            {/* AI Analysis Card */}
            <Card
              sx={{
                mb: 3,
                background: "rgba(30, 41, 59, 0.8)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(99, 102, 241, 0.2)",
              }}
            >
              <CardContent>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    AI Analysis
                  </Typography>
                  <Chip
                    label="Analyzing"
                    size="small"
                    sx={{
                      background: "rgba(99, 102, 241, 0.2)",
                      color: "#6366f1",
                      fontWeight: 600,
                    }}
                  />
                </Box>

                {Object.entries(metrics).map(([key, value]) => {
                  let color = "#6366f1"
                  if (value >= 85) color = "#10b981"
                  else if (value >= 70) color = "#8b5cf6"
                  else if (value >= 60) color = "#f59e0b"

                  return (
                    <Box key={key} sx={{ mb: 3 }}>
                      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                        <Typography variant="body2" sx={{ textTransform: "capitalize", fontWeight: 500 }}>
                          {key.replace(/([A-Z])/g, " $1").trim()}
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 700, color }}>
                          {value}%
                        </Typography>
                      </Box>
                      <LinearProgress
                        variant="determinate"
                        value={value}
                        sx={{
                          height: 8,
                          borderRadius: 4,
                          backgroundColor: "rgba(255,255,255,0.05)",
                          "& .MuiLinearProgress-bar": {
                            background: `linear-gradient(90deg, ${color} 0%, ${color}dd 100%)`,
                            borderRadius: 4,
                          },
                        }}
                      />
                    </Box>
                  )
                })}
              </CardContent>
            </Card>

            {/* Live Insights Card */}
            <Card
              sx={{
                mb: 3,
                background: "rgba(30, 41, 59, 0.8)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(99, 102, 241, 0.2)",
              }}
            >
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                  Live Insights
                </Typography>

                {liveInsights.map((insight, index) => (
                  <Paper
                    key={index}
                    elevation={0}
                    sx={{
                      p: 2,
                      mb: 2,
                      background: `rgba(${insight.type === "success" ? "16, 185, 129" : insight.type === "warning" ? "245, 158, 11" : "99, 102, 241"}, 0.1)`,
                      border: `1px solid rgba(${insight.type === "success" ? "16, 185, 129" : insight.type === "warning" ? "245, 158, 11" : "99, 102, 241"}, 0.3)`,
                      borderRadius: 2,
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1.5 }}>
                      <insight.icon sx={{ fontSize: 20, color: getInsightColor(insight.type), mt: 0.3 }} />
                      <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                          {insight.title}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {insight.description}
                        </Typography>
                      </Box>
                    </Box>
                  </Paper>
                ))}
              </CardContent>
            </Card>

            {/* Interview Progress Card */}
            <Card
              sx={{
                background: "rgba(30, 41, 59, 0.8)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(99, 102, 241, 0.2)",
              }}
            >
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                  Interview Progress
                </Typography>

                <Box sx={{ mb: 3 }}>
                  <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      Questions Answered
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 700 }}>
                      {questionsAnswered}/{totalQuestions}
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={(questionsAnswered / totalQuestions) * 100}
                    sx={{
                      height: 8,
                      borderRadius: 4,
                      backgroundColor: "rgba(255,255,255,0.05)",
                      "& .MuiLinearProgress-bar": {
                        background: "linear-gradient(90deg, #6366f1 0%, #a855f7 100%)",
                        borderRadius: 4,
                      },
                    }}
                  />
                </Box>

                <Box>
                  <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      Time Elapsed
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 700 }}>
                      {formatTime(1800 - timeLeft)} / 30:00
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={((1800 - timeLeft) / 1800) * 100}
                    sx={{
                      height: 8,
                      borderRadius: 4,
                      backgroundColor: "rgba(255,255,255,0.05)",
                      "& .MuiLinearProgress-bar": {
                        background: "linear-gradient(90deg, #10b981 0%, #34d399 100%)",
                        borderRadius: 4,
                      },
                    }}
                  />
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  )
}

export default Interview
