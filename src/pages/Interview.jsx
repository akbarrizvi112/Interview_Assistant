import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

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
  Avatar,
  IconButton,
  Fade,
  Zoom,
  Stack,
  Divider,
} from "@mui/material";

import {
  FiberManualRecord,
  SmartToy,
  Mic,
  PlayArrow,
  Assessment,
  ExitToApp,
  Person,
  Videocam,
  CheckCircle,
} from "@mui/icons-material";

import Navbar from "../components/Navbar";
import sendMessageToRasa from "../services/rasaService";

/* ===============================
   INTERVIEW STAGES (STATE MACHINE)
=================================*/
const STAGES = {
  PAIR: "PAIR",
  READY: "READY",
  INTERVIEW: "INTERVIEW",
  REPORT: "REPORT",
  END: "END",
};

const interview = () => {
  const navigate = useNavigate();

  /* ===============================
     CORE STATES
  =================================*/
  const [stage, setStage] = useState(STAGES.PAIR);
  const [instructions, setInstructions] = useState(
    "Position your face in the frame and stay still."
  );
  const [results, setResults] = useState("Results will appear here...");
  const [timeLeft, setTimeLeft] = useState(1800);
  const [waveform, setWaveform] = useState(Array(25).fill(20));
  const [userText, setUserText] = useState("");
  const [botText, setBotText] = useState("");
  const [listening, setListening] = useState(false);

  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = SpeechRecognition ? new SpeechRecognition() : null;
  if (recognition) recognition.lang = "en-US";

  const speak = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    window.speechSynthesis.speak(utterance);
  };

  const handleVoiceChat = () => {
    if (!recognition) return alert("Speech Recognition not supported");

    setListening(true);
    recognition.start();

    recognition.onresult = async (event) => {
      const text = event.results[0][0].transcript;
      setUserText(text);

      const response = await sendMessageToRasa(text);
      const botReply = response.map((m) => m.text).join(" ");
      setBotText(botReply);

      speak(botReply);
      setListening(false);
    };

    recognition.onerror = () => setListening(false);
  };

  /* ===============================
     ANALYSIS METRICS (UI)
  =================================*/
  const [metrics] = useState({
    confidence: 87,
    eyeContact: 92,
    bodyLanguage: 78,
    speechClarity: 85,
  });

  /* ===============================
     REFS (IMPORTANT)
  =================================*/
  const captureTimerRef = useRef(null);
  const interviewTimerRef = useRef(null);

  /* ===============================
     PAIR / FACE CAPTURE
  =================================*/
  const pair = async () => {
    try {
      await fetch("http://localhost:5000/start_capture");

      setStage(STAGES.PAIR);
      setInstructions("Hold still. Capturing image in 10s...");

      let remaining = 10;
      captureTimerRef.current = setInterval(() => {
        setInstructions(`Hold still. Capturing in ${remaining}s...`);
        remaining--;

        if (remaining < 0) {
          clearInterval(captureTimerRef.current);
          setInstructions("Face captured successfully!");
          setStage(STAGES.READY);
        }
      }, 1000);
    } catch (error) {
      console.error("Error starting capture:", error);
      setInstructions("Error starting capture. Please try again.");
    }
  };

  /* ===============================
     START INTERVIEW
  =================================*/
  const startInterview = async () => {
    try {
      await fetch("http://localhost:5000/start_interview");

      setStage(STAGES.INTERVIEW);
      setInstructions("Interview started. Monitoring confidence...");

      interviewTimerRef.current = setTimeout(() => {
        setStage(STAGES.REPORT);
        setInstructions("Interview completed. Generate report.");
      }, 60000);
    } catch (error) {
      console.error("Error starting interview:", error);
      setInstructions("Error starting interview. Please try again.");
    }
  };

  /* ===============================
     ANSWER (VOICE TEST)
  =================================*/
  const answer = async () => {
    try {
      setInstructions("Recording answer and analyzing voice...");
      await fetch("http://localhost:5000/voice_test");

      setTimeout(async () => {
        await fetchResults();
        setInstructions("Answer analyzed. You may continue.");
      }, 11000);
    } catch (error) {
      console.error("Error in voice test:", error);
      setInstructions("Error analyzing voice. Please try again.");
    }
  };

  /* ===============================
     FETCH REPORT
  =================================*/
  const fetchResults = async () => {
    try {
      const res = await fetch("http://localhost:5000/report");

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const data = await res.json();

      setResults(
        `Cloth Type: ${data.cloth}\n` +
          `Body Movement: ${data.bodyMovement}%\n` +
          `Voice Fluency: ${data.voiceFluency}\n` +
          `Voice Pitch: ${data.voicePitch}\n` +
          `Overall Confidence: ${data.confidence}`
      );
    } catch (error) {
      console.error("Error fetching report:", error);
      setResults("Failed to fetch report. Please try again.");
    }
  };

  /* ===============================
     EXIT INTERVIEW
  =================================*/
  const exitInterview = async () => {
    clearInterval(captureTimerRef.current);
    clearTimeout(interviewTimerRef.current);

    try {
      await fetch("http://localhost:5000/");
    } catch (error) {
      console.error("Error exiting:", error);
    } finally {
      navigate("/");
    }
  };

  /* ===============================
     TIMER
  =================================*/
  useEffect(() => {
    if (stage !== STAGES.INTERVIEW) return;

    const timer = setInterval(() => {
      setTimeLeft((t) => (t > 0 ? t - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [stage]);

  const formatTime = (s) =>
    `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;

  const getStageColor = () => {
    switch (stage) {
      case STAGES.PAIR:
        return "#3b82f6";
      case STAGES.READY:
        return "#10b981";
      case STAGES.INTERVIEW:
        return "#f59e0b";
      case STAGES.REPORT:
        return "#8b5cf6";
      default:
        return "#6366f1";
    }
  };

  /* ===============================
     UI
  =================================*/
  return (
    <Box sx={{ minHeight: "100vh", background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)" }}>
      <Navbar />

      <Container maxWidth="xl" sx={{ py: 4 }}>
        {/* HEADER SECTION */}
        <Fade in timeout={800}>
          <Box mb={4}>
            <Typography
              variant="h4"
              fontWeight={700}
              sx={{
                background: "linear-gradient(45deg, #6366f1, #a855f7)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                mb: 1,
              }}
            >
              AI Interview Assistant
            </Typography>
            <Typography variant="body2" color="rgba(255,255,255,0.6)">
              Real-time confidence analysis and behavioral assessment
            </Typography>
          </Box>
        </Fade>

        <Grid container spacing={3}>
          {/* LEFT PANEL */}
          <Grid item xs={12} lg={8}>
            <Zoom in timeout={600}>
              <Card
                sx={{
                  background: "rgba(30,41,59,0.95)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(99,102,241,0.2)",
                  borderRadius: 3,
                  boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  {/* HEADER */}
                  <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                    <Box display="flex" alignItems="center" gap={2}>
                      <Avatar
                        sx={{
                          bgcolor: getStageColor(),
                          width: 56,
                          height: 56,
                          boxShadow: `0 0 20px ${getStageColor()}40`,
                        }}
                      >
                        <SmartToy fontSize="large" />
                      </Avatar>
                      <Box>
                        <Typography variant="h6" fontWeight={600} color="white">
                          AI Interviewer
                        </Typography>
                        <Typography variant="caption" color="rgba(255,255,255,0.6)">
                          Smart Confidence Analyzer
                        </Typography>
                      </Box>
                    </Box>

                    <Stack direction="row" spacing={2} alignItems="center">
                      {stage === STAGES.INTERVIEW && (
                        <Chip
                          label={formatTime(timeLeft)}
                          sx={{
                            bgcolor: "rgba(245,158,11,0.2)",
                            color: "#fbbf24",
                            fontWeight: 600,
                            fontSize: "1rem",
                          }}
                        />
                      )}
                      <Chip
                        icon={<FiberManualRecord sx={{ animation: "pulse 2s infinite" }} />}
                        label={stage}
                        sx={{
                          bgcolor: `${getStageColor()}30`,
                          color: getStageColor(),
                          fontWeight: 600,
                          borderRadius: 2,
                        }}
                      />
                    </Stack>
                  </Box>

                  {/* CAMERA FEED */}
                  <Box
                    sx={{
                      position: "relative",
                      height: 420,
                      mb: 3,
                      borderRadius: 3,
                      overflow: "hidden",
                      border: `3px solid ${getStageColor()}`,
                      boxShadow: `0 0 40px ${getStageColor()}40`,
                      background: "#000",
                    }}
                  >
                    <img
                      src="http://localhost:5000/video_feed"
                      alt="Camera"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                    <Box
                      sx={{
                        position: "absolute",
                        top: 16,
                        left: 16,
                        display: "flex",
                        gap: 1,
                      }}
                    >
                      <Chip
                        icon={<Videocam />}
                        label="LIVE"
                        size="small"
                        sx={{
                          bgcolor: "rgba(239,68,68,0.9)",
                          color: "white",
                          fontWeight: 600,
                        }}
                      />
                    </Box>
                  </Box>

                  {/* INSTRUCTIONS */}
                  <Paper
                    elevation={0}
                    sx={{
                      p: 2.5,
                      mb: 3,
                      background: "linear-gradient(135deg, rgba(99,102,241,0.1), rgba(168,85,247,0.1))",
                      border: "1px solid rgba(99,102,241,0.3)",
                      borderRadius: 2,
                    }}
                  >
                    <Typography
                      variant="body1"
                      color="white"
                      sx={{ display: "flex", alignItems: "center", gap: 1 }}
                    >
                      <CheckCircle sx={{ color: getStageColor() }} />
                      {instructions}
                    </Typography>
                  </Paper>

                  {/* CONVERSATION SECTION */}
                  {(userText || botText) && (
                    <Stack spacing={2} mb={3}>
                      {userText && (
                        <Fade in timeout={500}>
                          <Box display="flex" gap={2}>
                            <Avatar sx={{ bgcolor: "#3b82f6" }}>
                              <Person />
                            </Avatar>
                            <Paper
                              sx={{
                                flex: 1,
                                p: 2,
                                background: "rgba(59,130,246,0.1)",
                                border: "1px solid rgba(59,130,246,0.3)",
                                borderRadius: 2,
                              }}
                            >
                              <Typography variant="caption" color="rgba(255,255,255,0.6)" mb={0.5}>
                                You
                              </Typography>
                              <Typography color="white">{userText}</Typography>
                            </Paper>
                          </Box>
                        </Fade>
                      )}

                      {botText && (
                        <Fade in timeout={500}>
                          <Box display="flex" gap={2}>
                            <Avatar sx={{ bgcolor: "#a855f7" }}>
                              <SmartToy />
                            </Avatar>
                            <Paper
                              sx={{
                                flex: 1,
                                p: 2,
                                background: "rgba(168,85,247,0.1)",
                                border: "1px solid rgba(168,85,247,0.3)",
                                borderRadius: 2,
                              }}
                            >
                              <Typography variant="caption" color="rgba(255,255,255,0.6)" mb={0.5}>
                                AI Interviewer
                              </Typography>
                              <Typography color="white">{botText}</Typography>
                            </Paper>
                          </Box>
                        </Fade>
                      )}
                    </Stack>
                  )}

                  <Divider sx={{ borderColor: "rgba(99,102,241,0.2)", mb: 3 }} />

                  {/* CONTROLS */}
                 
                    <Stack direction="row" spacing={2} justifyContent="center" alignItems="center">
                                        {/* MIC BUTTON - Now available in INTERVIEW and REPORT stages */}
                                        {(stage === STAGES.INTERVIEW || stage === STAGES.REPORT) && (
                                          <IconButton
                                            onClick={handleVoiceChat}
                                            disabled={listening}
                                            sx={{
                                              width: 64,
                                              height: 64,
                                              background: listening
                                                ? "rgba(239,68,68,0.2)"
                                                : "rgba(99,102,241,0.2)",
                                              border: `2px solid ${listening ? "#ef4444" : "#6366f1"}`,
                                              "&:hover": {
                                                background: listening
                                                  ? "rgba(239,68,68,0.3)"
                                                  : "rgba(99,102,241,0.3)",
                                                transform: "scale(1.05)",
                                              },
                                              transition: "all 0.3s ease",
                                            }}
                                          >
                                            <Mic sx={{ color: listening ? "#ef4444" : "#6366f1", fontSize: 32 }} />
                                          </IconButton>
                                        )}
                    {stage === STAGES.PAIR && (
                      <Button
                        variant="contained"
                        size="large"
                        startIcon={<PlayArrow />}
                        onClick={pair}
                        sx={{
                          px: 4,
                          py: 1.5,
                          background: "linear-gradient(45deg, #6366f1, #8b5cf6)",
                          fontWeight: 600,
                          fontSize: "1rem",
                          borderRadius: 2,
                          "&:hover": {
                            background: "linear-gradient(45deg, #4f46e5, #7c3aed)",
                            transform: "translateY(-2px)",
                            boxShadow: "0 10px 30px rgba(99,102,241,0.4)",
                          },
                          transition: "all 0.3s ease",
                        }}
                      >
                        Start Pairing
                      </Button>
                    )}

                    {stage === STAGES.READY && (
                      <Button
                        variant="contained"
                        size="large"
                        startIcon={<PlayArrow />}
                        onClick={startInterview}
                        sx={{
                          px: 4,
                          py: 1.5,
                          background: "linear-gradient(45deg, #10b981, #059669)",
                          fontWeight: 600,
                          fontSize: "1rem",
                          borderRadius: 2,
                          "&:hover": {
                            background: "linear-gradient(45deg, #059669, #047857)",
                            transform: "translateY(-2px)",
                            boxShadow: "0 10px 30px rgba(16,185,129,0.4)",
                          },
                          transition: "all 0.3s ease",
                        }}
                      >
                        Start Interview
                      </Button>
                    )}

                    {stage === STAGES.INTERVIEW && (
                      <Button
                        variant="contained"
                        size="large"
                        startIcon={<Mic />}
                        onClick={answer}
                        sx={{
                          px: 4,
                          py: 1.5,
                          background: "linear-gradient(45deg, #f59e0b, #d97706)",
                          fontWeight: 600,
                          fontSize: "1rem",
                          borderRadius: 2,
                          "&:hover": {
                            background: "linear-gradient(45deg, #d97706, #b45309)",
                            transform: "translateY(-2px)",
                            boxShadow: "0 10px 30px rgba(245,158,11,0.4)",
                          },
                          transition: "all 0.3s ease",
                        }}
                      >
                        Answer Question
                      </Button>
                    )}

                    {stage === STAGES.REPORT && (
                      <Button
                        variant="contained"
                        size="large"
                        startIcon={<Assessment />}
                        onClick={fetchResults}
                        sx={{
                          px: 4,
                          py: 1.5,
                          background: "linear-gradient(45deg, #8b5cf6, #7c3aed)",
                          fontWeight: 600,
                          fontSize: "1rem",
                          borderRadius: 2,
                          "&:hover": {
                            background: "linear-gradient(45deg, #7c3aed, #6d28d9)",
                            transform: "translateY(-2px)",
                            boxShadow: "0 10px 30px rgba(139,92,246,0.4)",
                          },
                          transition: "all 0.3s ease",
                        }}
                      >
                        Generate Report
                      </Button>
                    )}

                    {(stage === STAGES.REPORT || stage === STAGES.END) && (
                      <Button
                        variant="contained"
                        size="large"
                        startIcon={<ExitToApp />}
                        onClick={exitInterview}
                        sx={{
                          px: 4,
                          py: 1.5,
                          background: "linear-gradient(45deg, #ef4444, #dc2626)",
                          fontWeight: 600,
                          fontSize: "1rem",
                          borderRadius: 2,
                          "&:hover": {
                            background: "linear-gradient(45deg, #dc2626, #b91c1c)",
                            transform: "translateY(-2px)",
                            boxShadow: "0 10px 30px rgba(239,68,68,0.4)",
                          },
                          transition: "all 0.3s ease",
                        }}
                      >
                        Exit Interview
                      </Button>
                    )}
                  </Stack>
                </CardContent>
              </Card>
            </Zoom>
          </Grid>

          {/* RIGHT PANEL */}
          <Grid item xs={12} lg={4}>
            <Stack spacing={3}>
              {/* METRICS CARD */}
              <Zoom in timeout={700}>
                <Card
                  sx={{
                    background: "rgba(30,41,59,0.95)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(99,102,241,0.2)",
                    borderRadius: 3,
                    boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Typography variant="h6" fontWeight={600} color="white" mb={3}>
                      Live Analysis
                    </Typography>

                    <Stack spacing={3}>
                      {Object.entries(metrics).map(([key, value]) => (
                        <Box key={key}>
                          <Box display="flex" justifyContent="space-between" mb={1}>
                            <Typography
                              variant="body2"
                              color="rgba(255,255,255,0.8)"
                              textTransform="capitalize"
                            >
                              {key.replace(/([A-Z])/g, " $1").trim()}
                            </Typography>
                            <Typography variant="body2" fontWeight={600} color={getStageColor()}>
                              {value}%
                            </Typography>
                          </Box>
                          <LinearProgress
                            variant="determinate"
                            value={value}
                            sx={{
                              height: 8,
                              borderRadius: 4,
                              bgcolor: "rgba(99,102,241,0.2)",
                              "& .MuiLinearProgress-bar": {
                                background: `linear-gradient(90deg, ${getStageColor()}, ${getStageColor()}cc)`,
                                borderRadius: 4,
                              },
                            }}
                          />
                        </Box>
                      ))}
                    </Stack>
                  </CardContent>
                </Card>
              </Zoom>

              {/* REPORT CARD */}
              <Zoom in timeout={800}>
                <Card
                  sx={{
                    background: "rgba(30,41,59,0.95)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(99,102,241,0.2)",
                    borderRadius: 3,
                    boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Typography variant="h6" fontWeight={600} color="white" mb={2}>
                      Interview Report
                    </Typography>
                    <Paper
                      elevation={0}
                      sx={{
                        p: 2.5,
                        background: "rgba(15,23,42,0.6)",
                        border: "1px solid rgba(99,102,241,0.2)",
                        borderRadius: 2,
                        whiteSpace: "pre-wrap",
                        minHeight: 200,
                      }}
                    >
                      <Typography variant="body2" color="rgba(255,255,255,0.8)" fontFamily="monospace">
                        {results}
                      </Typography>
                    </Paper>
                  </CardContent>
                </Card>
              </Zoom>
            </Stack>
          </Grid>
        </Grid>
      </Container>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </Box>
  );
};

export default interview;