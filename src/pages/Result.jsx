
import { useNavigate } from "react-router-dom"
import {
  Box,
  Container,
  Typography,
  Button,
  Card,
  CardContent,
  Grid,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  LinearProgress,
} from "@mui/material"
import {
  EmojiEvents,
  Download,
  Replay,
  TrendingUp,
  CheckCircle,
  Lightbulb,
  Visibility,
  RecordVoiceOver,
  Psychology,
  Speed,
} from "@mui/icons-material"
import  useInterview  from "../context/InterviewContext"
import Navbar from "../components/Navbar"

const Result = () => {
  const navigate = useNavigate()
  const { resultData } = useInterview()

  if (!resultData) {
    navigate("/")
    return null
  }

  const detailedMetrics = [
    { label: "Eye Contact", value: 92, icon: Visibility, color: "#60a5fa" },
    { label: "Body Language", value: 78, icon: Psychology, color: "#ec4899" },
    { label: "Voice Tone", value: 85, icon: RecordVoiceOver, color: "#34d399" },
    { label: "Speaking Pace", value: 80, icon: Speed, color: "#fbbf24" },
    { label: "Answer Quality", value: 88, icon: Lightbulb, color: "#a78bfa" },
  ]

  return (
    <Box sx={{ minHeight: "100vh", background: "lrgba(15, 23, 42, 0.9)" }}>
      <Navbar />

      <Container maxWidth="lg" sx={{ py: 6 }}>
        {/* Hero Section */}
        <Box sx={{ textAlign: "center", mb: 3 }}>
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: 100,
              height: 100,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #10b981 0%, #34d399 100%)",
              mb: 3,
              animation: "float 3s ease-in-out infinite",
            }}
          >
            <EmojiEvents sx={{ fontSize: 50, color: "#fff" }} />
          </Box>

          <Typography variant="h3" sx={{ mb: 2, fontWeight: 800, color: "#fff" }}>
            Interview Complete!
          </Typography>

          <Typography variant="h6" sx={{ mb: 2, color: "rgba(255, 255, 255, 0.7)" }}>
            Here's your detailed performance analysis
          </Typography>
        </Box>

        {/* Score Cards */}
        <Grid container spacing={6} sx={{ mb: 4, px:15} } >
          <Grid item xs={12} md={4}>
            <Card
              sx={{
                display: "flex",
                background: "rgba(30, 41, 59, 0.6)",
                backdropFilter: "blur(10px)",
                border: "2px solid rgba(99, 102, 241, 0.3)",
                textAlign: "center",
                px: 3,
                height: "100%",
                animation: "fadeUp 0.8s ease-out",
                "@keyframes fadeUp": {
                  from: { opacity: 0, transform: "translateY(30px)" },
                  to: { opacity: 1, transform: "translateY(0)" },
                },
              }}
            >
              <CardContent sx={{ py: 4 }}>
                <Box
                  sx={{
                    position: "relative",
                    width: 140,
                    height: 140,
                    margin: "0 auto",
                    mb: 2,
                    
                  }}
                >
                  <Box
                    sx={{
                      position: "absolute",
                      inset: 0,
                      borderRadius: "50%",
                      background: `conic-gradient(#6366f1 ${resultData.overallScore * 3.6}deg, rgba(99, 102, 241, 0.1) 0deg)`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Box
                      sx={{
                        width: 110,
                        height: 110,
                        borderRadius: "50%",
                        background: "rgba(30, 41, 59, 0.95)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Typography variant="h2" sx={{ fontWeight: 800, color: "#6366f1" }}>
                        {resultData.overallScore}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 600, color: "#fff" }}>
                  Excellent Performance
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Top 5% of candidates
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card
              sx={{
                background: "rgba(30, 41, 59, 0.6)",
                backdropFilter: "blur(10px)",
                border: "2px solid rgba(16, 185, 129, 0.3)",
                textAlign: "center",
                 px: 3,
                height: "100%",
                  animation: "fadeUp 0.8s ease-out",
                "@keyframes fadeUp": {
                  from: { opacity: 0, transform: "translateY(30px)" },
                  to: { opacity: 1, transform: "translateY(0)" },
                },
              }}
            >
              <CardContent sx={{ py: 4 }}>
                <Box
                  sx={{
                    position: "relative",
                    width: 140,
                    height: 140,
                    margin: "0 auto",
                    mb: 2,
                  }}
                >
                  <Box
                    sx={{
                      position: "absolute",
                      inset: 0,
                      borderRadius: "50%",
                      background: `conic-gradient(#10b981 ${resultData.confidenceScore * 3.6}deg, rgba(16, 185, 129, 0.1) 0deg)`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Box
                      sx={{
                        width: 110,
                        height: 110,
                        borderRadius: "50%",
                        background: "rgba(30, 41, 59, 0.95)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Typography variant="h2" sx={{ fontWeight: 800, color: "#10b981" }}>
                        {resultData.confidenceScore}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 600, color: "#fff" }}>
                  Strong Presence
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Very confident delivery
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card
              sx={{
                background: "rgba(30, 41, 59, 0.6)",
                backdropFilter: "blur(10px)",
                border: "2px solid rgba(236, 72, 153, 0.3)",
                textAlign: "center",
                 px: 3,
                height: "100%",
                  animation: "fadeUp 0.8s ease-out",
                "@keyframes fadeUp": {
                  from: { opacity: 0, transform: "translateY(30px)" },
                  to: { opacity: 1, transform: "translateY(0)" },
                },
              }}
            >
              <CardContent sx={{ py: 4 }}>
                <Box
                  sx={{
                    position: "relative",
                    width: 140,
                    height: 140,
                    margin: "0 auto",
                    mb: 2,
                  }}
                >
                  <Box
                    sx={{
                      position: "absolute",
                      inset: 0,
                      borderRadius: "50%",
                      background: `conic-gradient(#ec4899 ${resultData.communicationScore * 3.6}deg, rgba(236, 72, 153, 0.1) 0deg)`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Box
                      sx={{
                        width: 110,
                        height: 110,
                        borderRadius: "50%",
                        background: "rgba(30, 41, 59, 0.95)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Typography variant="h2" sx={{ fontWeight: 800, color: "#ec4899" }}>
                        {resultData.communicationScore}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 600, color: "#fff" }}>
                  Clear Articulation
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Well-structured answers
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Grid container spacing={0}>
          {/* Detailed Metrics */}
          <Grid item xs={12} md={3} sx={{ mb: 1, px:15} }>
            <Card
              sx={{
                background: "rgba(30, 41, 59, 0.6)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(99, 102, 241, 0.2)",
                height: "100%",
              }}
            >
              <CardContent>
                <Typography variant="h5" sx={{ mb: 3, fontWeight: 600, color: "#fff" }}>
                  Detailed Metrics
                </Typography>

                {detailedMetrics.map((metric, index) => (
                  <Box key={index} sx={{ mb: 3 }}>
                    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 1 }}>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <metric.icon sx={{ fontSize: 20, color: metric.color }} />
                        <Typography variant="body2" sx={{ fontWeight: 500, color: "#fff" }}>
                          {metric.label}
                        </Typography>
                      </Box>
                      <Typography variant="body2" sx={{ fontWeight: 700, color: metric.color }}>
                        {metric.value}%
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={metric.value}
                      sx={{
                        height: 8,
                        borderRadius: 4,
                        backgroundColor: "rgba(255,255,255,0.05)",
                        "& .MuiLinearProgress-bar": {
                          background: metric.color,
                          borderRadius: 4,
                        },
                      }}
                    />
                  </Box>
                ))}
              </CardContent>
            </Card>
          </Grid>

          {/* AI Feedback */}
          <Grid item xs={12} md={6}>
            <Card
              sx={{
                mb: 3,
                background: "rgba(16, 185, 129, 0.1)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(16, 185, 129, 0.3)",
              }}
            >
              <CardContent>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
                  <TrendingUp sx={{ color: "#10b981" }} />
                  <Typography variant="h6" sx={{ fontWeight: 600, color: "#fff" }}>
                    Strengths
                  </Typography>
                </Box>
                <List dense>
                  {resultData.strengths.map((strength, index) => (
                    <ListItem key={index} sx={{ px: 0 }}>
                      <ListItemIcon sx={{ minWidth: 32 }}>
                        <CheckCircle sx={{ fontSize: 18, color: "#10b981" }} />
                      </ListItemIcon>
                      <ListItemText
                        primary={strength}
                        primaryTypographyProps={{
                          variant: "body2",
                          sx: { color: "rgba(255, 255, 255, 0.9)" },
                        }}
                      />
                    </ListItem>
                  ))}
                </List>
              </CardContent>
            </Card>

            <Card
              sx={{
                mb: 3,
                background: "rgba(245, 158, 11, 0.1)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(245, 158, 11, 0.3)",
              }}
            >
              <CardContent>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
                  <TrendingUp sx={{ color: "#f59e0b" }} />
                  <Typography variant="h6" sx={{ fontWeight: 600, color: "#fff" }}>
                    Areas to Improve
                  </Typography>
                </Box>
                <List dense>
                  {resultData.improvements.map((improvement, index) => (
                    <ListItem key={index} sx={{ px: 0 }}>
                      <ListItemIcon sx={{ minWidth: 32 }}>
                        <TrendingUp sx={{ fontSize: 18, color: "#f59e0b" }} />
                      </ListItemIcon>
                      <ListItemText
                        primary={improvement}
                        primaryTypographyProps={{
                          variant: "body2",
                          sx: { color: "rgba(255, 255, 255, 0.9)" },
                        }}
                      />
                    </ListItem>
                  ))}
                </List>
              </CardContent>
            </Card>

            <Card
              sx={{
                background: "rgba(139, 92, 246, 0.1)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(139, 92, 246, 0.3)",
              }}
            >
              <CardContent>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
                  <Lightbulb sx={{ color: "#8b5cf6" }} />
                  <Typography variant="h6" sx={{ fontWeight: 600, color: "#fff" }}>
                    Recommendations
                  </Typography>
                </Box>
                <List dense>
                  {resultData.recommendations.map((recommendation, index) => (
                    <ListItem key={index} sx={{ px: 0 }}>
                      <ListItemIcon sx={{ minWidth: 32 }}>
                        <Lightbulb sx={{ fontSize: 18, color: "#8b5cf6" }} />
                      </ListItemIcon>
                      <ListItemText
                        primary={recommendation}
                        primaryTypographyProps={{
                          variant: "body2",
                          sx: { color: "rgba(255, 255, 255, 0.9)" },
                        }}
                      />
                    </ListItem>
                  ))}
                </List>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Action Buttons */}
        <Box sx={{ display: "flex", gap: 2, justifyContent: "center", mt: 4, flexWrap: "wrap" }}>
          <Button
            variant="contained"
            size="large"
            startIcon={<Download />}
            sx={{
              px: 5,
              py: 1.5,
              background: "linear-gradient(90deg, #6366f1 0%, #8b5cf6 100%)",
              fontWeight: 600,
              "&:hover": {
                background: "linear-gradient(90deg, #4f46e5 0%, #7c3aed 100%)",
              },
            }}
          >
            Download Report
          </Button>

          <Button
            variant="outlined"
            size="large"
            startIcon={<Replay />}
            onClick={() => navigate("/details")}
            sx={{
              px: 5,
              py: 1.5,
              borderColor: "rgba(255, 255, 255, 0.3)",
              color: "#fff",
              fontWeight: 600,
              borderWidth: 2,
              "&:hover": {
                borderColor: "#fff",
                borderWidth: 2,
              },
            }}
          >
            Practice Again
          </Button>
        </Box>
      </Container>
    </Box>
  )
}

export default Result
