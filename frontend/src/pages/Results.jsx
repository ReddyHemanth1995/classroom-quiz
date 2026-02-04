
import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Trophy, CheckCircle2, XCircle, Clock, ArrowLeft, Lock } from 'lucide-react'

export default function Results() {
  const { attemptId } = useParams()
  const navigate = useNavigate()
  const [results, setResults] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchResults()
  }, [attemptId])

  const fetchResults = async () => {
    try {
      const res = await fetch(/api/attempts/, {
        headers: { 'Authorization': Bearer  }
      })
      const data = await res.json()
      setResults(data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className='flex items-center justify-center h-64'>
        <div className='w-8 h-8 border-4 border-apple-blue border-t-transparent rounded-full animate-spin' />
      </div>
    )
  }

  if (!results) {
    return <div className='text-center py-20'>Results not found</div>
  }

  // Locked state
  if (results.status === 'pending_release') {
    return (
      <div className='min-h-[80vh] flex items-center justify-center'>
        <div className='card text-center max-w-md w-full'>
          <div className='w-20 h-20 bg-apple-gray-6 rounded-full flex items-center justify-center mx-auto mb-6'>
            <Lock className='w-10 h-10 text-apple-gray' />
          </div>
          <h2 className='title-large mb-2'>Results Locked</h2>
          <p className='text-body mb-2'>Your instructor hasn't released the results yet.</p>
          <p className='text-small mb-6'>Check back later!</p>
          <div className='bg-apple-blue/5 rounded-xl p-4 mb-6'>
            <div className='text-3xl font-bold text-apple-blue'>{results.score}/{results.total}</div>
            <div className='text-small text-apple-gray'>Your Score</div>
          </div>
          <button onClick={() => navigate('/join')} className='btn-secondary w-full'>
            <ArrowLeft className='w-5 h-5 inline mr-2' />
            Back to Join
          </button>
        </div>
      </div>
    )
  }

  const percentage = Math.round((results.score / results.total) * 100)

  return (
    <div className='max-w-2xl mx-auto space-y-6'>
      {/* Score Header */}
      <div className='card text-center'>
        <div className='w-20 h-20 bg-apple-blue/10 rounded-full flex items-center justify-center mx-auto mb-4'>
          <Trophy className='w-10 h-10 text-apple-blue' />
        </div>
        <h1 className='title-large mb-2'>Quiz Complete!</h1>
        <div className='flex items-center justify-center gap-2 mb-4'>
          <span className='text-5xl font-bold text-apple-black'>{results.score}</span>
          <span className='text-2xl text-apple-gray'>/ {results.total}</span>
        </div>
        <div className={inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium }>
          {percentage}% {percentage >= 80 ? 'Excellent!' : percentage >= 60 ? 'Good job!' : 'Keep practicing!'}
        </div>
      </div>

      {/* Question Review */}
      <div className='space-y-4'>
        <h2 className='title-medium'>Question Review</h2>
        
        {results.questions?.map((q, idx) => {
          const isCorrect = q.your_answer === q.correct_index
          
          return (
            <div key={q.id} className={card border-l-4 }>
              <div className='flex items-start gap-3 mb-4'>
                <div className={w-6 h-6 rounded-full flex items-center justify-center shrink-0 }>
                  {isCorrect ? <CheckCircle2 className='w-4 h-4' /> : <XCircle className='w-4 h-4' />}
                </div>
                <div>
                  <span className='text-xs font-medium text-apple-gray mb-1 block'>
                    Question {idx + 1}
                  </span>
                  <p className='font-medium text-apple-black'>{q.text}</p>
                </div>
              </div>

              <div className='space-y-2 ml-9'>
                {q.options.map((opt, optIdx) => (
                  <div
                    key={optIdx}
                    className={p-3 rounded-lg text-sm }
                  >
                    <span className='font-medium mr-2'>{String.fromCharCode(65 + optIdx)}.</span>
                    {opt}
                    {optIdx === q.correct_index && <span className='ml-2 text-xs'>(Correct)</span>}
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      <button onClick={() => navigate('/join')} className='btn-secondary w-full'>
        <ArrowLeft className='w-5 h-5 inline mr-2' />
        Take Another Quiz
      </button>
    </div>
  )
}


