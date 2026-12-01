import { GoogleGenerativeAI } from '@google/generative-ai'

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY

if (!API_KEY) {
  console.error(
    'Missing VITE_GEMINI_API_KEY environment variable. Please add it to your .env file.'
  )
}

const genAI = new GoogleGenerativeAI(API_KEY || '')

// Using gemini-2.5-flash (the correct model name for the newer API)
export const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' })
