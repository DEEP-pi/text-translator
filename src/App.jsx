import { useState } from 'react'
import axios from 'axios'
import './App.css'
import {LoaderPinwheel} from "lucide-react"

const languages = [
  { name: 'English', code: 'en' },
  { name: 'Hindi', code: 'hi' },
  { name: 'Spanish', code: 'es' },
  { name: 'French', code: 'fr' },
  { name: 'German', code: 'de' },
  { name: 'Japanese', code: 'ja' },
]

function App() {
  const [text, setText] = useState('')
  const [fromLanguage, setFromLanguage] = useState('en')
  const [toLanguage, setToLanguage] = useState('hi')
  const [result, setResult] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  async function translateText() {
    setIsLoading(true)
    if (text.trim() === '') {
      setResult('Please enter some text first.')
      return
    }

    setIsLoading(true)
    setResult('')

    try {
      const response = await axios.post(
        'https://google-translator9.p.rapidapi.com/v2',
        {
          q: text,
          source: fromLanguage,
          target: toLanguage,
          format: 'text',
        },
        {
          headers: {
            'x-rapidapi-key': import.meta.env.VITE_RAPIDAPI_KEY,
            'x-rapidapi-host': 'google-translator9.p.rapidapi.com',
            'Content-Type': 'application/json',
          },
        },
      )

      const data = response.data
      const translatedText = data.data.translations[0].translatedText

      setResult(translatedText)
    } catch {
      setResult('Translation failed. Please check your API key or internet.')
    }

    setIsLoading(false)
  }

  function swapLanguages() {
    setFromLanguage(toLanguage)
    setToLanguage(fromLanguage)
    setResult('')
  }

  function clearText() {
    setText('')
    setResult('')
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 px-4 py-10 text-slate-100">
      <div className="mx-auto max-w-4xl rounded-2xl border border-white/15 bg-slate-900/55 p-6 shadow-2xl shadow-black/40 backdrop-blur-xl">
        <div className="mb-6 rounded-xl border border-white/10 bg-white/10 p-5 shadow-lg shadow-black/20">
          <h1 className="mb-2 text-3xl font-bold">Text Translator</h1>
          <p className="text-slate-300">
            Type your text and choose the languages.
          </p>
        </div>

        <div className="mb-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-white/10 p-4 shadow-md shadow-black/20 backdrop-blur">
            <label className="mb-2 block font-medium">From</label>
            <select
              className="w-full rounded-lg border border-white/10 bg-slate-800/90 p-3 text-slate-100 outline-none focus:border-cyan-400"
              value={fromLanguage}
              onChange={(event) => setFromLanguage(event.target.value)}
            >
              {languages.map((language) => (
                <option key={language.code} value={language.code}>
                  {language.name}
                </option>
              ))}
            </select>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/10 p-4 shadow-md shadow-black/20 backdrop-blur">
            <label className="mb-2 block font-medium">To</label>
            <select
              className="w-full rounded-lg border border-white/10 bg-slate-800/90 p-3 text-slate-100 outline-none focus:border-cyan-400"
              value={toLanguage}
              onChange={(event) => setToLanguage(event.target.value)}
            >
              {languages.map((language) => (
                <option key={language.code} value={language.code}>
                  {language.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-white/10 p-4 shadow-md shadow-black/20 backdrop-blur">
            <label className="mb-2 block font-medium">Your text</label>
            <textarea
              className="h-44 w-full resize-none rounded-lg border border-white/10 bg-slate-800/90 p-3 text-slate-100 outline-none placeholder:text-slate-500 focus:border-cyan-400"
              placeholder="Type something here..."
              value={text}
              onChange={(event) => setText(event.target.value)}
            ></textarea>
            <p className="mt-2 text-sm text-slate-400">
              {text.length} characters
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/10 p-4 shadow-md shadow-black/20 backdrop-blur">
            <label className="mb-2 block font-medium">Translation</label>
            <textarea
              className="h-44 w-full resize-none rounded-lg border border-white/10 bg-slate-800/70 p-3 text-slate-100 outline-none placeholder:text-slate-500"
              placeholder="Translation will appear here..."
              value={isLoading ? 'Translating...' : result}
              readOnly
            ></textarea>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <button
            className="rounded-lg border border-white/10 bg-slate-800/80 px-4 py-3 font-semibold shadow hover:bg-slate-700"
            onClick={swapLanguages}
          >
            Swap
          </button>
          <button
            className="rounded-lg border border-white/10 bg-slate-800/80 px-4 py-3 font-semibold shadow hover:bg-slate-700"
            onClick={clearText}
          >
            Clear
          </button>
          <button
            className="rounded-lg bg-cyan-500 px-4 py-3 font-semibold text-slate-950 shadow-lg shadow-cyan-950/50 hover:bg-cyan-400 disabled:cursor-not-allowed disabled:bg-slate-500 sm:ml-auto"
            onClick={translateText}
            disabled={isLoading}
          >
            {isLoading ? 'Translating...' : 'Translate'}
          </button>
        </div>
      </div>
    </main>
  )
}

export default App
