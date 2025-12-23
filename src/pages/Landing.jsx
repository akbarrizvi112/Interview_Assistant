import { Box, Container, Typography, Button, Chip } from "@mui/material"
import { ArrowForward, PlayArrow } from "@mui/icons-material"
import { useNavigate } from "react-router-dom"
import Navbar from "../components/Navbar"

const Landing = () => {
  const navigate = useNavigate()

  return (
    <Box
      sx={{
        minHeight: "100vh",
        position: "relative",
        overflow: "hidden",
        background: "lrgba(15, 23, 42, 0.9)",
        backgroundSize: "600% 600%",
        animation: "gradientBG 14s ease infinite",

        "@keyframes gradientBG": {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
      }}
    >   
      <Navbar />
  

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        <Box
          sx={{
            minHeight: "calc(100vh - 64px)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            py: 8,
            animation: "fadeUp 1s ease-out",

            "@keyframes fadeUp": {
              from: { opacity: 0, transform: "translateY(30px)" },
              to: { opacity: 1, transform: "translateY(0)" },
            },
          }}
        >
          <Chip
            label="AI-Powered Interview Platform"
            sx={{
              mb: 4,
              px: 3,
              py: 2,
              fontSize: "0.9rem",
              fontWeight: 600,
              background: "rgba(139, 92, 246, 0.15)",
              color: "#7c3aed",
              border: "1px solid rgba(139, 92, 246, 0.3)",
            }}
          />

          <Typography
            variant="h1"
            sx={{
              mb: 2,
              fontSize: { xs: "2.5rem", md: "4rem", lg: "4.5rem" },
              fontWeight: 900,
              lineHeight: 1.1,
              color: "#fff",
            }}
          >
            Master Your Interview with
          </Typography>

          <Typography
            variant="h1"
            sx={{
              mb: 4,
              fontSize: { xs: "2.5rem", md: "4rem", lg: "4.5rem" },
              fontWeight: 900,
              lineHeight: 1.1,
              background: "linear-gradient(90deg, #60a5fa, #a78bfa, #f472b6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            AI Intelligence
          </Typography>

          <Typography
            variant="h6"
            sx={{
              mb: 6,
              maxWidth: "700px",
              color: "#fff",
              fontSize: "1.125rem",
              lineHeight: 1.6,
            }}
          >
            Practice real-time interviews with advanced AI analysis. Get instant feedback on confidence,
            communication skills, and performance insights.
          </Typography>

          <Box sx={{ display: "flex", gap: 3, flexWrap: "wrap" }}>
            <Button
              variant="contained"
              size="large"
              endIcon={<ArrowForward />}
              onClick={() => navigate("/details")}
              sx={{
                px: 5,
                py: 2,
                fontSize: "1.1rem",
                fontWeight: 600,
                background: "linear-gradient(90deg, #6366f1, #8b5cf6)",
                boxShadow: "0 10px 30px rgba(99, 102, 241, 0.35)",
                transition: "all 0.3s ease",
                "&:hover": {
                  transform: "translateY(-3px)",
                  boxShadow: "0 15px 40px rgba(99, 102, 241, 0.5)",
                },
              }}
            >
              Start Interview
            </Button>

            <Button
              variant="outlined"
              size="large"
              startIcon={<PlayArrow />}
              sx={{
                px: 5,
                py: 2,
                fontSize: "1.1rem",
                fontWeight: 600,
                borderColor: "#6366f1",
                color: "#fffb",
                borderWidth: 2,
                transition: "all 0.3s ease",
                "&:hover": {
                  background: "rgba(99, 102, 241, 0.1)",
                  transform: "translateY(-3px)",
                },
              }}
            >
              View Demo
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}

export default Landing
