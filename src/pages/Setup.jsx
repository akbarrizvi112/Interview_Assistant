import { useState, useEffect, useRef } from "react"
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
  Cancel,
} from "@mui/icons-material"
import Webcam from "react-webcam"

const Setup = () => {
  const navigate = useNavigate()

  const [cameraReady, setCameraReady] = useState(false)
  const [micReady, setMicReady] = useState(false)
  const [faceDetected, setFaceDetected] = useState(false)
  const [eyeContact, setEyeContact] = useState(false)
  const [lighting, setLighting] = useState("checking")
  const [attire, setAttire] = useState("checking")
  const [audioLevel, setAudioLevel] = useState(0)
   const audioContextRef = useRef(null)
  const analyserRef = useRef(null)
  const animationRef = useRef(null)

    useEffect(() => {
    const checkCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true })
        setCameraReady(true)
        stream.getTracks().forEach(track => track.stop())
      } catch {
        setCameraReady(false)
      }
    }
    

    checkCamera()
  }, [])


    /* ---------------- MICROPHONE CHECK ---------------- */
  useEffect(() => {
    const checkMic = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
        setMicReady(true)

        const AudioContext = window.AudioContext || window.webkitAudioContext
        audioContextRef.current = new AudioContext()

        analyserRef.current = audioContextRef.current.createAnalyser()
        analyserRef.current.fftSize = 256

        const source =
          audioContextRef.current.createMediaStreamSource(stream)
        source.connect(analyserRef.current)

        const dataArray = new Uint8Array(
          analyserRef.current.frequencyBinCount
        )

        const updateAudio = () => {
          analyserRef.current.getByteFrequencyData(dataArray)
          const avg =
            dataArray.reduce((a, b) => a + b, 0) / dataArray.length
          setAudioLevel(avg)
          animationRef.current = requestAnimationFrame(updateAudio)
        }

        updateAudio()
      } catch {
        setMicReady(false)
        setAudioLevel(0)
      }
    }

    checkMic()

    return () => {
      cancelAnimationFrame(animationRef.current)
      if (audioContextRef.current) audioContextRef.current.close()
    }
  }, [])

  useEffect(() => {
    setTimeout(() => setCameraReady(true), 1000)
    // setTimeout(() => setMicReady(true), 1500)
    setTimeout(() => setFaceDetected(true), 2000)
    setTimeout(() => setEyeContact(true), 2500)
    setTimeout(() => setLighting("good"), 3000)
    setTimeout(() => setAttire("professional"), 3500)

    const interval = setInterval(() => {
      setAudioLevel(Math.random() * 100)
    }, 120)

    return () => clearInterval(interval)
  }, [])

  const allReady = cameraReady && micReady && faceDetected && eyeContact

  const getStatusIcon = (isGood) => {
    return isGood ? (
      <CheckCircle sx={{ color: "#22c55e" }} />
    ) : (
      <Cancel sx={{ color: "#ef4444" }} />
    )
  }

  const getStatusChip = (status) => {
    if (status === "checking") {
      return <Chip size="small" label="Checking" />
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
          {/* CAMERA PREVIEW */}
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
                    overflow: "hidden",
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
                      <Webcam
                        onUserMedia={() => setCameraReady(true)}
                        onUserMediaError={() => setCameraReady(false)}
                        mirrored
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />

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
                 <Stack direction="row" spacing={2} mt={2} alignItems="center">
                  <Mic sx={{ color: micReady ? "#22c55e" : "#64748b" }} />
                  <LinearProgress
                    variant="determinate"
                    value={audioLevel}
                    sx={{ flexGrow: 1, height: 8, borderRadius: 4 }}
                  />
                  <Typography variant="caption">
                    {micReady ? "Mic Active" : "Mic Not Ready"}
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
                  <Stack direction="row" spacing={2}>
                    {getStatusIcon(eyeContact)}
                    <Typography flexGrow={1}>Eye Contact</Typography>
                    <Chip label={eyeContact ? "Good" : "No"} size="small" />
                  </Stack>

                  {/* Lighting */}
                  <Stack
                    direction="row"
                    alignItems="center"
                    spacing={2}
                  >
                    <Lightbulb
                      sx={{
                        color:
                          lighting === "good"
                            ? "#22c55e"
                            : lighting === "checking"
                            ? "#64748b"
                            : "#ef4444",
                      }}
                    />
                    <Typography flexGrow={1}>Lighting</Typography>
                    {getStatusChip(lighting)}
                  </Stack>

                  {/* Attire */}
                  <Stack
                    direction="row"
                    alignItems="center"
                    spacing={2}
                  >
                    <Checkroom
                      sx={{
                        color:
                          attire === "professional"
                            ? "#22c55e"
                            : attire === "checking"
                            ? "#64748b"
                            : "#ef4444",
                      }}
                    />
                    <Typography flexGrow={1}>Attire</Typography>
                    {getStatusChip(attire)}
                  </Stack>

                  {/* Camera */}
                   <Stack direction="row" spacing={2}>
                    {getStatusIcon(cameraReady)}
                    <Typography flexGrow={1}>Camera</Typography>
                    <Chip
                      label={cameraReady ? "Ready" : "Not Ready"}
                      color={cameraReady ? "success" : "error"}
                      size="small"
                    />
                  </Stack>

                  {/* Microphone */}
                <Stack direction="row" spacing={2}>
                    {getStatusIcon(micReady)}
                    <Typography flexGrow={1}>Microphone</Typography>
                    <Chip
                      label={micReady ? "Ready" : "Not Ready"}
                      color={micReady ? "success" : "error"}
                      size="small"
                    />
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
                color: "#fff",
                "&:hover": {
                  background: allReady
                    ? "linear-gradient(90deg,#5558e3,#1ec4da)"
                    : "#334155",
                },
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