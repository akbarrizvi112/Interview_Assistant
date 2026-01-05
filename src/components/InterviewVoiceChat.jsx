import { useState } from "react"
import { Box, Button, Typography, IconButton, Paper } from "@mui/material"
import { Mic } from "@mui/icons-material"
import sendMessageToRasa from "../services/rasaService"

const InterviewVoiceChat = () => {
  const [userText, setUserText] = useState("")
  const [botText, setBotText] = useState("")
  const [listening, setListening] = useState(false)

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
  const recognition = SpeechRecognition ? new SpeechRecognition() : null
  if (recognition) recognition.lang = "en-US"

  const speak = (text) => {
    const recognition = new SpeechRecognition()

    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = "en-US"
    window.speechSynthesis.speak(utterance)
  }

  const handleVoiceChat = () => {
    if (!recognition) return alert("Speech Recognition not supported")

    setListening(true)
    recognition.start()

    recognition.onresult = async (event) => {
      const text = event.results[0][0].transcript
      setUserText(text)

      const response = await sendMessageToRasa(text)
      const botReply = response.map((m) => m.text).join(" ")
      setBotText(botReply)

      speak(botReply)
      setListening(false)
    }

    recognition.onerror = () => setListening(false)
  }

  return (
    <Box sx={{ p: 3 }}>
      <Paper sx={{ p: 2, mb: 2 }}>
        <Typography variant="subtitle1">You:</Typography>
        <Typography>{userText || "Your answer will appear here..."}</Typography>
      </Paper>

      <Paper sx={{ p: 2, mb: 2 }}>
        <Typography variant="subtitle1">Bot:</Typography>
        <Typography>{botText || "Bot reply will appear here..."}</Typography>
      </Paper>

      <IconButton
        color={listening ? "error" : "primary"}
        onClick={handleVoiceChat}
        sx={{ width: 60, height: 60 }}
      >
        <Mic />
      </IconButton>
    </Box>
  )
}

export default InterviewVoiceChat