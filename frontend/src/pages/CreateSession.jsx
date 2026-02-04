import React, { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Wand2, Loader2, BookOpen, BarChart3, Clock, Hash } from 'lucide-react'

export default function CreateSession() {
  const [searchParams] = useSearchParams()
  const existingQuizId = searchParams.get('quizId')
  
  const [form, setForm] = useState({
    title: '',
    topic: '',
    subject: 'General',
    difficulty: 'medium',
    numQuestions: 10,
    timeLimit: 15
  })
  const [generatedQuiz, setGeneratedQuiz] = useState(null)
  const [loading, setLoading] = useState(false)
  const [sessionLoading, setSessionLoading] = useState(false)
  
  const navigate = useNavigate()

  const subjects = ['General', 'Mathematics', 'Science', 'History', 'Computer Science', 'Language']
  const difficulties = [
    { value: 'easy', label: 'Easy' },
    { value: 'medium', label: 'Medium' },
    { value: 'hard', label: 'Hard' }
  ]

  const handleGenerate = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const res = await fetch('/api/quizzes/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: new URLSearchParams({
          title: form.title,
          topic: form.topic,
          subject: form.subject,
          difficulty: form.difficulty,
          num_questions: form.numQuestions,
          time_limit_minutes: form.timeLimit
        })
      })

      if (!res.ok) throw new Error('Generation failed')
      const data = await res.json()
      setGeneratedQuiz(data)
    } catch (err) {
      alert('Failed to generate quiz: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleRegenerateQuestion = async (questionId) => {
    try {
      const res = await fetch(`/api/quizzes/${generatedQuiz.quiz_id}/regenerate-question`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: new URLSearchParams({ question_id: questionId })
      })
      
      if (!res.ok) throw new Error('Regeneration failed')
      const newQuestion = await res.json()
      
      // Replace question in list
      setGeneratedQuiz(prev => ({
        ...prev,
        questions: prev.questions.map(q => q.id === questionId ? newQuestion : q)
      }))
    } catch (err) {
      alert('Failed to regenerate: ' + err.message)
    }
  }

  const handleLaunchSession = async () => {
    setSessionLoading(true)
    try {
      const res = await fetch('/api/sessions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: new URLSearchParams({
          quiz_id: generatedQuiz.quiz_id,
          time_limit_minutes: form.timeLimit
        })
      })

      if (!res.ok) throw new Error('Failed to create session')
      const session = await res.json()
      
      navigate(`/lobby/${session.session_id}`, { state: { session, quiz: generatedQuiz } })
    } catch (err) {
      alert('Failed to launch: ' + err.message)
    } finally {
      setSessionLoading(false)
    }
  }

  if (generatedQuiz) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="title-large">Review AI Quiz</h1>
            <p className="text-body mt-1">{generatedQuiz.questions.length} questions generated</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setGeneratedQuiz(null)}
              className="btn-secondary"
            >
              Regenerate All
            </button>
            <button
              onClick={handleLaunchSession}
              disabled={sessionLoading}
              className="btn-primary flex items-center gap-2"
            >
              {sessionLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <Wand2 className="w-5 h-5" />
                  Launch Session
                </>
              )}
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {generatedQuiz.questions.map((q, idx) => (
            <div key={q.id} className="card">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <span className="text-xs font-medium text-apple-blue mb-2 block">
                    Question {idx + 1}
                  </span>
                  <h3 className="font-medium text-lg mb-4">{q.text}</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {q.options.map((opt, optIdx) => (
                      <div
                        key={optIdx}
                        className={`p-3 rounded-lg border ${
                          optIdx === q.correct_index
                            ? 'border-apple-green bg-apple-green/5 text-apple-green'
                            : 'border-apple-gray-5 bg-white'
                        }`}
                      >
                        <span className="font-medium mr-2">{String.fromCharCode(65 + optIdx)}.</span>
                        {opt}
                      </div>
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => handleRegenerateQuestion(q.id)}
                  className="p-2 text-apple-gray hover:text-apple-blue hover:bg-apple-blue/10 rounded-lg transition-colors"
                  title="Regenerate this question"
                >
                  <Wand2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="title-large">Create AI Quiz</h1>
        <p className="text-body mt-2">Enter a topic and let AI generate questions</p>
      </div>

      <form onSubmit={handleGenerate} className="card space-y-6">
        <div>
          <label className="block text-sm font-medium text-apple-black mb-2">
            Quiz Title
          </label>
          <input
            type="text"
            placeholder="e.g., Machine Learning Basics"
            value={form.title}
            onChange={(e) => setForm({...form, title: e.target.value})}
            className="input-field"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-apple-black mb-2">
            Topic
          </label>
          <input
            type="text"
            placeholder="e.g., supervised vs unsupervised learning"
            value={form.topic}
            onChange={(e) => setForm({...form, topic: e.target.value})}
            className="input-field"
            required
          />
          <p className="text-xs text-apple-gray mt-1">Be specific for better results</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-apple-black mb-2">
              <BookOpen className="w-4 h-4 inline mr-1" />
              Subject
            </label>
            <select
              value={form.subject}
              onChange={(e) => setForm({...form, subject: e.target.value})}
              className="input-field"
            >
              {subjects.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-apple-black mb-2">
              <BarChart3 className="w-4 h-4 inline mr-1" />
              Difficulty
            </label>
            <select
              value={form.difficulty}
              onChange={(e) => setForm({...form, difficulty: e.target.value})}
              className="input-field"
            >
              {difficulties.map(d => <option key={d.value} value={d.value}>{d.label}</option>)}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-apple-black mb-2">
              <Hash className="w-4 h-4 inline mr-1" />
              Questions: {form.numQuestions}
            </label>
            <input
              type="range"
              min="5"
              max="30"
              value={form.numQuestions}
              onChange={(e) => setForm({...form, numQuestions: parseInt(e.target.value)})}
              className="w-full accent-apple-blue"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-apple-black mb-2">
              <Clock className="w-4 h-4 inline mr-1" />
              Time: {form.timeLimit} min
            </label>
            <input
              type="range"
              min="5"
              max="60"
              step="5"
              value={form.timeLimit}
              onChange={(e) => setForm({...form, timeLimit: parseInt(e.target.value)})}
              className="w-full accent-apple-blue"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Wand2 className="w-5 h-5" />
              Generate Quiz
            </>
          )}
        </button>
      </form>
    </div>
  )
}


