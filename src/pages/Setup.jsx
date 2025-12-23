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
  LinearProgress,
  Chip,
  Stack,
} from "@mui/material"
import {
  Videocam,
  Mic,
  CheckCircle,
  Warning,
  ArrowForward,
  Lightbulb,
  RemoveRedEye,
  Checkroom,
} from "@mui/icons-material"
import Webcam from "react-webcam"

const Setup = () => {
  const navigate = useNavigate()

  const [cameraReady, setCameraReady] = useState(false)
  const [micReady, setMicReady] = useState(false)
  const [faceDetected, setFaceDetected] = useState(false)
  const [eyeContact, setEyeContact] = useState("checking")
  const [lighting, setLighting] = useState("checking")
  const [attire, setAttire] = useState("checking")
  const [audioLevel, setAudioLevel] = useState(0)

  useEffect(() => {
    setTimeout(() => setCameraReady(true), 1000)
    setTimeout(() => setMicReady(true), 1500)
    setTimeout(() => setFaceDetected(true), 2000)
    setTimeout(() => setEyeContact("good"), 2500)
    setTimeout(() => setLighting("good"), 3000)
    setTimeout(() => setAttire("professional"), 3500)

    const interval = setInterval(() => {
      setAudioLevel(Math.random() * 100)
    }, 120)

    return () => clearInterval(interval)
  }, [])

  const allReady = cameraReady && micReady && faceDetected

  const getStatusChip = (status) => {
    if (status === "checking") {
      return <Chip size="large" label="Checking" />
    }
    if (status === "good" || status === "professional") {
      return (
        <Chip
          size="small"
          label="Good"
          color="success"
          icon={<CheckCircle />}
        />
      )
    }
    return (
      <Chip
        size="small"
        label="Fix Needed"
        color="warning"
        icon={<Warning />}
      />
    )
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        background:
          "radial-gradient(circle at top, #1e293b 0%, #020617 70%)",
      }}
    >
      <Container maxWidth="lg">
        {/* HEADER */}
        <Box textAlign="center" mb={6}>
          <Typography
            variant="h3"
            fontWeight={700}
            sx={{
              background:
                "linear-gradient(90deg, #6366f1, #22d3ee)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Interview Setup
          </Typography>
          <Typography
            mt={1}
            color="text.secondary"
            maxWidth={500}
            mx="auto"
          >
            Ensure your camera, microphone, and environment are
            perfectly prepared before starting.
          </Typography>
        </Box>

        <Grid container spacing={4} alignItems="center">

          {/* CAMERA PANEL */}
          <Grid item xs={12} md={8}>
            <Card
              sx={{
                height: 620,
                width: 820,
                borderRadius: 4,
                background: "rgba(15, 23, 42, 0.9)",
                backdropFilter: "blur(14px)",
                border: "1px solid rgba(99,102,241,0.2)",
                display: "flex",
                
              }}
              
            >
                <Webcam/>
              <CardContent
                sx={{
                  height: "100%",
                  width: "100%",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <Box
                  sx={{
                    flexGrow: 1,
                    borderRadius: 3,
                    bgcolor: "#020617",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                  }}
                >
                  {!cameraReady ? (
                    <Stack spacing={2} alignItems="center">
                      <Videocam sx={{ fontSize: 64, color: "#64748b" }} />
                      <Typography color="text.secondary">
                        Initializing Camera
                      </Typography>
                    </Stack>
                  ) : (
                    <>
                      <Typography color="text.secondary">
                        🎥 Live Camera Preview
                      </Typography>

                      {faceDetected && (
                        <Box
                          sx={{
                            position: "absolute",
                            inset: "18%",
                            borderRadius: 2,
                            border: "3px solid #22d3ee",
                            animation: "pulse 2s infinite",
                          }}
                        />
                      )}
                    </>
                  )}
                </Box>

                {/* AUDIO */}
                <Stack direction="row" spacing={2} mt={3} alignItems="center">
                  <Mic sx={{ color: micReady ? "#22c55e" : "#64748b" }} />
                  <LinearProgress
                    variant="determinate"
                    value={audioLevel}
                    sx={{
                      flexGrow: 1,
                      height: 8,
                      borderRadius: 4,
                      backgroundColor: "#020617",
                      "& .MuiLinearProgress-bar": {
                        background:
                          "linear-gradient(90deg,#6366f1,#22d3ee)",
                      },
                    }}
                  />
                  <Typography variant="caption" color="text.secondary">
                    {micReady ? "Mic Active" : "Checking"}
                  </Typography>
                </Stack>
              </CardContent>
            </Card>
          </Grid>

          {/* SYSTEM CHECK */}
          <Grid item xs={12} md={4}>
            <Card
              sx={{
                borderRadius: 4,
                background: "rgba(15, 23, 42, 0.9)",
                border: "1px solid rgba(99,102,241,0.2)",
              }}
            >
              <CardContent>
                <Typography variant="h6" mb={3} fontWeight={600}>
                  System Diagnostics
                </Typography>

                <Stack spacing={2}>
                  {[
                    ["Eye Contact", RemoveRedEye, eyeContact],
                    ["Lighting", Lightbulb, lighting],
                    ["Attire", Checkroom, attire],
                  ].map(([label, Icon, value]) => (
                    <Stack
                      key={label}
                      direction="row"
                      alignItems="center"
                      spacing={2}
                    >
                      <Icon sx={{ color: "#22c55e" }} />
                      <Typography flexGrow={1}>
                        {label}
                      </Typography>
                      {getStatusChip(value)}
                    </Stack>
                  ))}

                  <Stack direction="row" spacing={2}>
                    <Videocam sx={{ color: "#22c55e" }} />
                    <Typography flexGrow={1}>Camera</Typography>
                    <Chip label="Ready" color="success" size="small" />
                  </Stack>

                  <Stack direction="row" spacing={2}>
                    <Mic sx={{ color: "#22c55e" }} />
                    <Typography flexGrow={1}>Microphone</Typography>
                    <Chip label="Ready" color="success" size="small" />
                  </Stack>
                </Stack>
              </CardContent>
            </Card>

            {/* CTA */}
            <Button
              fullWidth
              size="large"
              sx={{
                mt: 3,
                py: 1.6,
                borderRadius: 3,
                fontWeight: 600,
                background: allReady
                  ? "linear-gradient(90deg,#6366f1,#22d3ee)"
                  : "#334155",
              }}
              disabled={!allReady}
              endIcon={<ArrowForward />}
              onClick={() => navigate("/interview")}
            >
              {allReady ? "Start Interview" : "Checking System"}
            </Button>
          </Grid>
        </Grid>
      </Container>
    </Box>
  )
}

export default Setup
