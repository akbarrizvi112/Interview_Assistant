import { useState } from "react"
import { useNavigate } from "react-router-dom"
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Stepper,
  Step,
  StepLabel,
  Paper,
  Chip,
} from "@mui/material"
import { ArrowForward } from "@mui/icons-material"
import useInterview from "../context/InterviewContext"

const InterviewDetails = () => {
  const navigate = useNavigate()
  const { updateInterviewData } = useInterview()

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    interviewType: "",
    jobRole: "",
    experienceLevel: "",
    difficulty: "",
    duration: 15,
  })

  const handleChange = (field) => (event) => {
    setFormData({ ...formData, [field]: event.target.value })
  }

  const handleSubmit = () => {
    updateInterviewData(formData)
    navigate("/setup")
  }

  const isFormValid =
    formData.fullName &&
    formData.email &&
    formData.interviewType &&
    formData.jobRole &&
    formData.experienceLevel &&
    formData.difficulty

  return (
    <Box
      sx={{
        minHeight: "100vh",
        position: "relative",
        overflow: "hidden",
        background: "linear-gradient(270deg, #0f172a, #1e293b, #312e81)",
        backgroundSize: "600% 600%",
        animation: "gradientBG 12s ease infinite",
        py: 10,

        "@keyframes gradientBG": {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
      }}
    >
      {/* 🌈 Floating Orbs */}
      <Box sx={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <Box
          sx={{
            position: "absolute",
            width: 300,
            height: 300,
            background: "#6366f1",
            borderRadius: "50%",
            filter: "blur(120px)",
            top: "10%",
            left: "15%",
            animation: "float1 10s ease-in-out infinite",
          }}
        />

        <Box
          sx={{
            position: "absolute",
            width: 250,
            height: 250,
            background: "#a855f7",
            borderRadius: "50%",
            filter: "blur(120px)",
            bottom: "15%",
            right: "10%",
            animation: "float2 12s ease-in-out infinite",
          }}
        />

        <style>
          {`
            @keyframes float1 {
              0%, 100% { transform: translateY(0); }
              50% { transform: translateY(-40px); }
            }

            @keyframes float2 {
              0%, 100% { transform: translateY(0); }
              50% { transform: translateY(50px); }
            }
          `}
        </style>
      </Box>

      <Container maxWidth="md" sx={{ position: "relative", zIndex: 1 }}>
        {/* Header */}
        <Box sx={{ mb: 10, textAlign: "center" }}>
          <Typography
            variant="h2"
            sx={{
              mb: 2,
              fontWeight: 800,
              background: "#fff",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Interview Details
          </Typography>

          <Typography variant="body1" color="#fff">
            Tell us about yourself and your interview preferences
          </Typography>
        </Box>

        {/* Stepper */}
        <Paper elevation={3} sx={{ mb: 4, p: 4, background: "#1e293b" }}>
          <Stepper activeStep={0} alternativeLabel>
            {["Interview Details", "Setup & Test", "Start Interview", "Results"].map(
              (label) => (
                <Step key={label}>
                  <StepLabel>{label}</StepLabel>
                </Step>
              )
            )}
          </Stepper>
        </Paper>

        {/* Form Card */}
        <Card
          sx={{
            animation: "fadeUp 0.8s ease-out",
            "@keyframes fadeUp": {
              from: { opacity: 0, transform: "translateY(30px)" },
              to: { opacity: 1, transform: "translateY(0)" },
            },
            background: "rgba(30, 41, 59, 0.85)",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(99, 102, 241, 0.25)",
          }}
        >
          <CardContent sx={{ p: 8 }}>
            <Grid container spacing={4}>
              <Grid item xs={12} md={6}>
                <TextField fullWidth label="Full Name" required onChange={handleChange("fullName")} />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField fullWidth label="Email" type="email" required onChange={handleChange("email")} />
              </Grid>

              <Grid item xs={12} md={6}>
                <FormControl fullWidth required>
                  <InputLabel>Interview Type</InputLabel>
                  <Select label="Interview Type" onChange={handleChange("interviewType")}>
                    <MenuItem value="Technical">Technical</MenuItem>
                    <MenuItem value="HR">HR</MenuItem>
                    <MenuItem value="Behavioral">Behavioral</MenuItem>
                    <MenuItem value="Mock">Mock</MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Job Role"
                  required
                  placeholder="Software Engineer"
                  onChange={handleChange("jobRole")}
                />
              </Grid>

              <Grid item xs={12} md={4}>
                <FormControl fullWidth required>
                  <InputLabel>Experience</InputLabel>
                  <Select label="Experience" onChange={handleChange("experienceLevel")}>
                    <MenuItem value="Fresher">Fresher</MenuItem>
                    <MenuItem value="Junior">Junior</MenuItem>
                    <MenuItem value="Mid">Mid-Level</MenuItem>
                    <MenuItem value="Senior">Senior</MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} md={4}>
                <FormControl fullWidth required>
                  <InputLabel>Difficulty</InputLabel>
                  <Select label="Difficulty" onChange={handleChange("difficulty")}>
                    <MenuItem value="Easy">
                      <Chip label="Easy" color="success" size="small" sx={{ mr: 1 }} />
                      Easy
                    </MenuItem>
                    <MenuItem value="Medium">
                      <Chip label="Medium" color="warning" size="small" sx={{ mr: 1 }} />
                      Medium
                    </MenuItem>
                    <MenuItem value="Hard">
                      <Chip label="Hard" color="error" size="small" sx={{ mr: 1 }} />
                      Hard
                    </MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} md={4}>
                <FormControl fullWidth>
                  <InputLabel>Duration</InputLabel>
                  <Select label="Duration" defaultValue={15} onChange={handleChange("duration")}>
                    <MenuItem value={10}>10 min</MenuItem>
                    <MenuItem value={15}>15 min</MenuItem>
                    <MenuItem value={20}>20 min</MenuItem>
                    <MenuItem value={30}>30 min</MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} sx={{ textAlign: "right" }}>
                <Button
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForward />}
                  disabled={!isFormValid}
                  onClick={handleSubmit}
                  sx={{
                    px: 4,
                    background: "linear-gradient(135deg, #6366f1, #a855f7)",
                  }}
                >
                  Proceed to Setup
                </Button>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Container>
    </Box>
  )
}

export default InterviewDetails
