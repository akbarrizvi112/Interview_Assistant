import { createContext, useState, useContext } from "react"

const InterviewContext = createContext()

const useInterview = () => {
  const context = useContext(InterviewContext)
  if (!context) {
    throw new Error("useInterview must be used within InterviewProvider")
  }
  return context
}

export const InterviewProvider = ({ children }) => {
  const [interviewData, setInterviewData] = useState({
    fullName: "",
    email: "",
    interviewType: "Technical",
    jobRole: "",
    experienceLevel: "Mid-Level",
    difficulty: "Medium",
    duration: 30,
  })

  const [analysisData, setAnalysisData] = useState({
    confidence: 0,
    eyeContact: 0,
    bodyLanguage: 0,
    speechClarity: 0,
    voiceTone: 0,
    speakingPace: 0,
    answerQuality: 0,
  })

  const [resultData, setResultData] = useState(null)

  const updateInterviewData = (data) => {
    setInterviewData((prev) => ({ ...prev, ...data }))
  }

  const updateAnalysisData = (data) => {
    setAnalysisData((prev) => ({ ...prev, ...data }))
  }

  const updateResultData = (data) => {
    setResultData(data)
  }

  return (
    <InterviewContext.Provider
      value={{
        interviewData,
        updateInterviewData,
        analysisData,
        updateAnalysisData,
        resultData,
        updateResultData,
      }}
    >
      {children}
    </InterviewContext.Provider>
  )
}

export default useInterview