// src/services/rasaService.js
import axios from "axios"

const sendMessageToRasa = async (message) => {
  try {
    const response = await axios.post(
      "http://localhost:5005/webhooks/rest/webhook",
      {
        sender: "browser_user",
        message: message, 
      }
    )
    return response.data
  } catch (error) {
    console.error("Error sending message to Rasa:", error)
    return []
  }
}

export default sendMessageToRasa
