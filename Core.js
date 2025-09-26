// Mock implementations for development
export const UploadFile = async ({ file }) => {
  // Simulate file upload
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        file_url: URL.createObjectURL(file),
        file_id: `file_${Date.now()}`
      })
    }, 1000)
  })
}

export const InvokeLLM = async ({ prompt, file_urls, response_json_schema }) => {
  // Mock AI response based on the prompt
  return new Promise((resolve) => {
    setTimeout(() => {
      // Simple mock response based on prompt content
      let response = {}
      
      if (prompt.includes('emotion analysis')) {
        response = {
          text_emotion: 'neutral',
          voice_emotion: file_urls ? 'calm' : null,
          facial_emotion: file_urls ? 'neutral' : null,
          combined_emotion: 'neutral',
          confidence_score: 0.7,
          emotional_consistency: 'consistent',
          psychological_insights: ['User appears to be in a reflective state'],
          support_recommendations: ['Continue sharing your thoughts']
        }
      } else if (prompt.includes('empathetic response')) {
        response = {
          content: "I hear what you're saying, and I want you to know that your feelings are completely valid. It takes courage to open up like this. Would you like to explore this feeling further together?",
          empathy_level: 8,
          therapeutic_approach: "validation_and_exploration",
          follow_up_suggestions: ["Consider what might be underlying these feelings", "Remember to practice self-compassion"]
        }
      }
      
      resolve(response)
    }, 2000)
  })
}