import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Play, Lock, Trash2, Users, Unlock } from 'lucide-react'
import { useToast } from '../components/Toast'

export default function InstructorDashboard() {
  const [quizzes, setQuizzes] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  const { showToast } = useToast()

  useEffect(() => {
    fetchQuizzes()
  }, [])

  const fetchQuizzes = async () => {
    try {
      const res = await fetch('/api/instructor/quizzes', { headers: { Authorization: Bearer  } })
      if (!res.ok) throw new Error('Failed to load quizzes')
      const data = await res.json()
      setQuizzes(data)
    } catch (err) {
      console.error(err)
      showToast('Failed to load quizzes', 'error')
    } finally {
      setLoading(false)
    }
  }

  const toggleRelease = async (quizId, currentStatus) => {
    try {
      await fetch(/api/quizzes//release-results?release=, {
        method: 'PATCH',
        headers: { Authorization: Bearer  }
      })
      fetchQuizzes()
      showToast('Updated release status', 'success')
    } catch (err) {
      console.error(err)
      showToast('Failed to update', 'error')
    }
  }

  if (loading) {
    return (
      <div className='flex items-center justify-center h-64'>
        <div className='w-8 h-8 border-4 border-apple-blue border-t-transparent rounded-full animate-spin' />
      </div>
    )
  }

  return (
    <div className='space-y-8'>
      <div className='flex items-center justify-between'>
        <div>
          <h1 className='title-large'>Your Quizzes</h1>
          <p className='text-small text-apple-gray'>Manage and launch live sessions</p>
        </div>
        <button onClick={() => navigate('/create-session')} className='btn-primary flex items-center gap-2'>
          <Plus className='w-5 h-5' /> New Quiz
        </button>
      </div>

      {quizzes.length === 0 ? (
        <div className='card text-center py-16'>
          <div className='w-16 h-16 bg-apple-gray-6 rounded-full flex items-center justify-center mx-auto mb-4'>
            <Play className='w-8 h-8 text-apple-gray' />
          </div>
          <h3 className='title-medium mb-2'>No quizzes yet</h3>
          <p className='text-body mb-6'>Create your first AI-generated quiz</p>
          <button onClick={() => navigate('/create-session')} className='btn-primary'>Create Quiz</button>
        </div>
      ) : (
        <div className='grid gap-4'>
          {quizzes.map((quiz) => (
            <div key={quiz.id} className='card flex items-center justify-between group'>
              <div className='flex-1'>
                <div className='flex items-center gap-3 mb-1'>
                  <h3 className='font-semibold text-lg'>{quiz.title}</h3>
                  <span className={	ext-xs px-2 py-1 rounded-full }>{quiz.status}</span>
                </div>
                <p className='text-small'>{quiz.question_count} questions â€¢ Created {new Date(quiz.created_at).toLocaleDateString()}</p>
              </div>

              <div className='flex items-center gap-2'>
                <button onClick={() => toggleRelease(quiz.id, quiz.results_released)} className={p-2 rounded-lg transition-colors } title={quiz.results_released ? 'Results released' : 'Results hidden'}>
                  {quiz.results_released ? <Unlock className='w-5 h-5' /> : <Lock className='w-5 h-5' />}
                </button>
                <button onClick={() => navigate(/create-session?quizId=)} className='btn-secondary flex items-center gap-2'>
                  <Users className='w-4 h-4' /> Launch
                </button>
                <button onClick={() => alert('Delete not implemented')} className='p-2 text-apple-gray hover:text-apple-red hover:bg-apple-red/10 rounded-lg transition-colors'>
                  <Trash2 className='w-5 h-5' />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
