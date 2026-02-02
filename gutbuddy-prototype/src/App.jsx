import { useState, useEffect } from 'react'

// GutBuddy - Gut Health Tracking App
// Colors: Gold #D4AF37, Mint #A8E6CF, Cream #FFF9F0

const GOALS = [
  { id: 'constipation', label: 'Relieve constipation', emoji: '💪' },
  { id: 'diarrhea', label: 'Manage diarrhea', emoji: '🎯' },
  { id: 'regular', label: 'Regular movements', emoji: '⏰' },
  { id: 'overall', label: 'Overall gut health', emoji: '🌟' },
  { id: 'bloating', label: 'Reduce bloating', emoji: '🎈' },
]

const SYMPTOMS = [
  { id: 'bloating', label: 'Bloating', emoji: '🎈' },
  { id: 'gas', label: 'Gas', emoji: '💨' },
  { id: 'pain', label: 'Pain', emoji: '😣' },
  { id: 'irregular', label: 'Irregular', emoji: '🔄' },
  { id: 'none', label: 'None', emoji: '✨' },
]

const FREQUENCIES = [
  { id: 'twice_plus', label: '2+ times daily', emoji: '🚀' },
  { id: 'once', label: 'Once daily', emoji: '✅' },
  { id: 'every_two', label: 'Every 2 days', emoji: '📅' },
  { id: 'weekly', label: '1-2 times weekly', emoji: '📆' },
]

const MOODS = ['😄', '😊', '😐', '😣', '😫']

const LEVELS = [
  { name: 'Seed', emoji: '🌱', minExp: 0 },
  { name: 'Sprout', emoji: '🌿', minExp: 100 },
  { name: 'Seedling', emoji: '🪴', minExp: 300 },
  { name: 'Sapling', emoji: '🌳', minExp: 600 },
  { name: 'Tree', emoji: '🌲', minExp: 1000 },
  { name: 'Bloom', emoji: '🌸', minExp: 1500 },
]

const BADGES = [
  { id: 'first_log', name: 'First Log', emoji: '📝', desc: 'Logged your first day' },
  { id: 'week_streak', name: 'Week Warrior', emoji: '🔥', desc: '7-day streak' },
  { id: 'month_streak', name: 'Month Master', emoji: '👑', desc: '30-day streak' },
  { id: 'healthy_week', name: 'Healthy Week', emoji: '💚', desc: '7 good days in a row' },
  { id: 'fiber_fan', name: 'Fiber Fan', emoji: '🥬', desc: 'Hit fiber goals 10 times' },
  { id: 'hydration_hero', name: 'Hydration Hero', emoji: '💧', desc: 'Logged water 20 times' },
]

const BRISTOL_SCALE = [
  { type: 1, desc: 'Separate hard lumps', emoji: '🪨', status: 'Constipation' },
  { type: 2, desc: 'Lumpy sausage', emoji: '🥜', status: 'Constipation' },
  { type: 3, desc: 'Cracked sausage', emoji: '🌭', status: 'Normal' },
  { type: 4, desc: 'Smooth snake', emoji: '🐍', status: 'Ideal' },
  { type: 5, desc: 'Soft blobs', emoji: '☁️', status: 'Normal' },
  { type: 6, desc: 'Fluffy pieces', emoji: '🧽', status: 'Diarrhea' },
  { type: 7, desc: 'Watery', emoji: '💧', status: 'Diarrhea' },
]

// Generate sample data for demo
const generateSampleData = () => {
  const data = {}
  const today = new Date()
  for (let i = 30; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)
    const dateStr = date.toISOString().split('T')[0]
    const score = Math.floor(Math.random() * 40) + 50
    const moods = ['😄', '😊', '😐', '😣', '😫']
    data[dateStr] = {
      score,
      feeling: moods[Math.floor(Math.random() * 3)],
      stoolCount: Math.floor(Math.random() * 3) + 1,
      memo: '',
      meals: { breakfast: null, lunch: null, dinner: null },
    }
  }
  return data
}

// Onboarding Component
function Onboarding({ onComplete }) {
  const [step, setStep] = useState(0)
  const [data, setData] = useState({
    name: '',
    gender: '',
    goal: '',
    symptoms: [],
    frequency: '',
    reminderTime: '09:00',
  })

  const updateData = (key, value) => setData(prev => ({ ...prev, [key]: value }))
  const toggleSymptom = (id) => {
    if (id === 'none') {
      setData(prev => ({ ...prev, symptoms: ['none'] }))
    } else {
      setData(prev => ({
        ...prev,
        symptoms: prev.symptoms.includes(id)
          ? prev.symptoms.filter(s => s !== id)
          : [...prev.symptoms.filter(s => s !== 'none'), id]
      }))
    }
  }

  const steps = [
    // Step 0: Welcome
    <div key="welcome" className="text-center">
      <div className="text-8xl mb-6">🌿</div>
      <h1 className="text-3xl font-bold text-gray-800 mb-4">Welcome to GutBuddy</h1>
      <p className="text-gray-600 mb-8">Your personal gut health companion</p>
      <p className="text-sm text-gray-500">Let's get to know you better</p>
    </div>,

    // Step 1: Name
    <div key="name" className="text-center">
      <div className="text-6xl mb-6">👋</div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">What's your name?</h2>
      <input
        type="text"
        value={data.name}
        onChange={(e) => updateData('name', e.target.value)}
        placeholder="Enter your name"
        className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-[#D4AF37] outline-none text-center text-lg"
      />
    </div>,

    // Step 2: Gender
    <div key="gender" className="text-center">
      <div className="text-6xl mb-6">🧑</div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">What's your gender?</h2>
      <div className="space-y-3">
        {['Male', 'Female', 'Other'].map(g => (
          <button
            key={g}
            onClick={() => updateData('gender', g)}
            className={`w-full py-4 rounded-2xl font-medium transition-all ${
              data.gender === g
                ? 'bg-[#D4AF37] text-white'
                : 'bg-white border-2 border-gray-200 text-gray-700 hover:border-[#D4AF37]'
            }`}
          >
            {g === 'Male' ? '👨' : g === 'Female' ? '👩' : '🧑'} {g}
          </button>
        ))}
      </div>
    </div>,

    // Step 3: Goal
    <div key="goal" className="text-center">
      <div className="text-6xl mb-6">🎯</div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">What's your main goal?</h2>
      <div className="space-y-3">
        {GOALS.map(g => (
          <button
            key={g.id}
            onClick={() => updateData('goal', g.id)}
            className={`w-full py-4 rounded-2xl font-medium transition-all ${
              data.goal === g.id
                ? 'bg-[#D4AF37] text-white'
                : 'bg-white border-2 border-gray-200 text-gray-700 hover:border-[#D4AF37]'
            }`}
          >
            {g.emoji} {g.label}
          </button>
        ))}
      </div>
    </div>,

    // Step 4: Symptoms
    <div key="symptoms" className="text-center">
      <div className="text-6xl mb-6">🩺</div>
      <h2 className="text-2xl font-bold text-gray-800 mb-2">Any symptoms?</h2>
      <p className="text-gray-500 mb-6">Select all that apply</p>
      <div className="space-y-3">
        {SYMPTOMS.map(s => (
          <button
            key={s.id}
            onClick={() => toggleSymptom(s.id)}
            className={`w-full py-4 rounded-2xl font-medium transition-all ${
              data.symptoms.includes(s.id)
                ? 'bg-[#A8E6CF] text-gray-800 border-2 border-[#A8E6CF]'
                : 'bg-white border-2 border-gray-200 text-gray-700 hover:border-[#A8E6CF]'
            }`}
          >
            {s.emoji} {s.label}
          </button>
        ))}
      </div>
    </div>,

    // Step 5: Frequency
    <div key="frequency" className="text-center">
      <div className="text-6xl mb-6">📊</div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">How often do you go?</h2>
      <div className="space-y-3">
        {FREQUENCIES.map(f => (
          <button
            key={f.id}
            onClick={() => updateData('frequency', f.id)}
            className={`w-full py-4 rounded-2xl font-medium transition-all ${
              data.frequency === f.id
                ? 'bg-[#D4AF37] text-white'
                : 'bg-white border-2 border-gray-200 text-gray-700 hover:border-[#D4AF37]'
            }`}
          >
            {f.emoji} {f.label}
          </button>
        ))}
      </div>
    </div>,

    // Step 6: Reminder
    <div key="reminder" className="text-center">
      <div className="text-6xl mb-6">⏰</div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Set daily reminder</h2>
      <input
        type="time"
        value={data.reminderTime}
        onChange={(e) => updateData('reminderTime', e.target.value)}
        className="w-full px-4 py-4 rounded-2xl border-2 border-gray-200 focus:border-[#D4AF37] outline-none text-center text-2xl"
      />
      <p className="text-gray-500 mt-4">We'll remind you to log your gut health</p>
    </div>,

    // Step 7: Complete
    <div key="complete" className="text-center">
      <div className="text-8xl mb-6">🎉</div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">You're all set, {data.name}!</h2>
      <div className="bg-white rounded-2xl p-6 text-left space-y-3">
        <p><span className="text-gray-500">Goal:</span> <span className="font-medium">{GOALS.find(g => g.id === data.goal)?.label}</span></p>
        <p><span className="text-gray-500">Symptoms:</span> <span className="font-medium">{data.symptoms.map(s => SYMPTOMS.find(sym => sym.id === s)?.emoji).join(' ') || 'None'}</span></p>
        <p><span className="text-gray-500">Frequency:</span> <span className="font-medium">{FREQUENCIES.find(f => f.id === data.frequency)?.label}</span></p>
        <p><span className="text-gray-500">Reminder:</span> <span className="font-medium">{data.reminderTime}</span></p>
      </div>
    </div>,
  ]

  const canProceed = () => {
    switch (step) {
      case 1: return data.name.trim().length > 0
      case 2: return data.gender !== ''
      case 3: return data.goal !== ''
      case 4: return data.symptoms.length > 0
      case 5: return data.frequency !== ''
      default: return true
    }
  }

  return (
    <div className="min-h-screen bg-[#FFF9F0] flex flex-col">
      {/* Progress bar */}
      <div className="p-4">
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#D4AF37] transition-all duration-300"
            style={{ width: `${((step + 1) / steps.length) * 100}%` }}
          />
        </div>
        <p className="text-center text-sm text-gray-500 mt-2">{step + 1} of {steps.length}</p>
      </div>

      {/* Content */}
      <div className="flex-1 px-6 py-8 overflow-auto">
        {steps[step]}
      </div>

      {/* Navigation */}
      <div className="p-6 space-y-3">
        {step === steps.length - 1 ? (
          <button
            onClick={() => onComplete(data)}
            className="w-full py-4 bg-[#D4AF37] text-white rounded-2xl font-bold text-lg"
          >
            Start Your Journey 🌿
          </button>
        ) : (
          <button
            onClick={() => setStep(s => s + 1)}
            disabled={!canProceed()}
            className={`w-full py-4 rounded-2xl font-bold text-lg transition-all ${
              canProceed()
                ? 'bg-[#D4AF37] text-white'
                : 'bg-gray-200 text-gray-400'
            }`}
          >
            Continue
          </button>
        )}
        {step > 0 && (
          <button
            onClick={() => setStep(s => s - 1)}
            className="w-full py-3 text-gray-500 font-medium"
          >
            Back
          </button>
        )}
      </div>
    </div>
  )
}

// Home Tab
function HomeTab({ records, onQuickAnalysis }) {
  const today = new Date().toISOString().split('T')[0]
  const todayRecord = records[today] || { score: 72 }
  const score = todayRecord.score

  const nutrition = {
    carbs: { value: 65, max: 100, color: '#FFB84D' },
    protein: { value: 45, max: 80, color: '#FF6B6B' },
    fat: { value: 30, max: 60, color: '#4ECDC4' },
    fiber: { value: 18, max: 30, color: '#A8E6CF' },
  }

  return (
    <div className="p-4 space-y-6">
      {/* Gut Score Circle */}
      <div className="bg-white rounded-3xl p-6 text-center">
        <h2 className="text-gray-500 mb-4">Today's Gut Score</h2>
        <div className="relative inline-block">
          <svg className="w-40 h-40 transform -rotate-90">
            <circle
              cx="80" cy="80" r="70"
              fill="none"
              stroke="#E5E7EB"
              strokeWidth="12"
            />
            <circle
              cx="80" cy="80" r="70"
              fill="none"
              stroke={score >= 70 ? '#A8E6CF' : score >= 50 ? '#FFB84D' : '#FF6B6B'}
              strokeWidth="12"
              strokeDasharray={`${(score / 100) * 440} 440`}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-bold text-gray-800">{score}%</span>
            <span className="text-sm text-gray-500">
              {score >= 70 ? '😄 Great!' : score >= 50 ? '😊 Good' : '😣 Needs work'}
            </span>
          </div>
        </div>
      </div>

      {/* Nutrition Bars */}
      <div className="bg-white rounded-3xl p-6">
        <h3 className="font-bold text-gray-800 mb-4">Today's Nutrition</h3>
        <div className="space-y-4">
          {Object.entries(nutrition).map(([key, { value, max, color }]) => (
            <div key={key}>
              <div className="flex justify-between text-sm mb-1">
                <span className="capitalize text-gray-600">{key}</span>
                <span className="text-gray-500">{value}g / {max}g</span>
              </div>
              <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{ width: `${(value / max) * 100}%`, backgroundColor: color }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <button
        onClick={onQuickAnalysis}
        className="w-full bg-[#D4AF37] text-white py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2"
      >
        <span>📸</span> Quick Stool Analysis
      </button>

      {/* Tips */}
      <div className="bg-[#A8E6CF]/30 rounded-3xl p-5">
        <h3 className="font-bold text-gray-800 mb-2">💡 Daily Tip</h3>
        <p className="text-gray-600 text-sm">
          Drink a glass of warm water first thing in the morning to kickstart your digestive system!
        </p>
      </div>
    </div>
  )
}

// Log Tab
function LogTab({ records, setRecords }) {
  const [mealTab, setMealTab] = useState('breakfast')
  const today = new Date().toISOString().split('T')[0]
  const todayRecord = records[today] || { feeling: '😊', stoolCount: 1, memo: '', meals: {} }

  const updateToday = (key, value) => {
    setRecords(prev => ({
      ...prev,
      [today]: { ...prev[today], ...todayRecord, [key]: value }
    }))
  }

  const meals = ['breakfast', 'lunch', 'dinner']

  return (
    <div className="p-4 space-y-6">
      {/* Meal Tabs */}
      <div className="bg-white rounded-3xl p-4">
        <div className="flex gap-2 mb-4">
          {meals.map(meal => (
            <button
              key={meal}
              onClick={() => setMealTab(meal)}
              className={`flex-1 py-2 rounded-xl font-medium capitalize transition-all ${
                mealTab === meal
                  ? 'bg-[#D4AF37] text-white'
                  : 'bg-gray-100 text-gray-600'
              }`}
            >
              {meal === 'breakfast' ? '🌅' : meal === 'lunch' ? '☀️' : '🌙'} {meal}
            </button>
          ))}
        </div>

        {/* Photo Upload */}
        <div className="border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center">
          <div className="text-4xl mb-2">📷</div>
          <p className="text-gray-500">Tap to add {mealTab} photo</p>
        </div>
      </div>

      {/* Mood Selector */}
      <div className="bg-white rounded-3xl p-4">
        <h3 className="font-bold text-gray-800 mb-3">How's your gut feeling?</h3>
        <div className="flex justify-between">
          {MOODS.map((mood, i) => (
            <button
              key={i}
              onClick={() => updateToday('feeling', mood)}
              className={`text-3xl p-2 rounded-xl transition-all ${
                todayRecord.feeling === mood
                  ? 'bg-[#A8E6CF] scale-110'
                  : 'hover:bg-gray-100'
              }`}
            >
              {mood}
            </button>
          ))}
        </div>
      </div>

      {/* Bowel Counter */}
      <div className="bg-white rounded-3xl p-4">
        <h3 className="font-bold text-gray-800 mb-3">Bowel movements today</h3>
        <div className="flex items-center justify-center gap-6">
          <button
            onClick={() => updateToday('stoolCount', Math.max(0, (todayRecord.stoolCount || 0) - 1))}
            className="w-12 h-12 rounded-full bg-gray-100 text-2xl font-bold text-gray-600"
          >
            -
          </button>
          <span className="text-4xl font-bold text-[#D4AF37]">{todayRecord.stoolCount || 0}</span>
          <button
            onClick={() => updateToday('stoolCount', (todayRecord.stoolCount || 0) + 1)}
            className="w-12 h-12 rounded-full bg-[#D4AF37] text-2xl font-bold text-white"
          >
            +
          </button>
        </div>
      </div>

      {/* Notes */}
      <div className="bg-white rounded-3xl p-4">
        <h3 className="font-bold text-gray-800 mb-3">Notes</h3>
        <textarea
          value={todayRecord.memo || ''}
          onChange={(e) => updateToday('memo', e.target.value)}
          placeholder="How did you feel today? Any triggers?"
          className="w-full h-24 p-3 rounded-xl bg-gray-50 border-none outline-none resize-none"
        />
      </div>

      {/* Save Button */}
      <button className="w-full bg-[#A8E6CF] text-gray-800 py-4 rounded-2xl font-bold text-lg">
        Save Today's Log ✨
      </button>
    </div>
  )
}

// History Tab
function HistoryTab({ records }) {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])

  // Calculate stats
  const dates = Object.keys(records).sort()
  const thisMonth = dates.filter(d => d.startsWith(new Date().toISOString().slice(0, 7)))

  const goodDays = thisMonth.filter(d => records[d].score >= 70).length
  const okayDays = thisMonth.filter(d => records[d].score >= 50 && records[d].score < 70).length
  const badDays = thisMonth.filter(d => records[d].score < 50).length
  const totalDays = thisMonth.length || 1

  const goodPercent = Math.round((goodDays / totalDays) * 100)
  const okayPercent = Math.round((okayDays / totalDays) * 100)
  const badPercent = Math.round((badDays / totalDays) * 100)

  const monthlyAvg = thisMonth.length > 0
    ? Math.round(thisMonth.reduce((sum, d) => sum + records[d].score, 0) / thisMonth.length)
    : 0

  // Weekly data for chart
  const last7Days = []
  for (let i = 6; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    const dateStr = date.toISOString().split('T')[0]
    last7Days.push({
      date: dateStr,
      day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][date.getDay()],
      record: records[dateStr]
    })
  }

  // Calendar generation
  const generateCalendar = () => {
    const now = new Date()
    const firstDay = new Date(now.getFullYear(), now.getMonth(), 1)
    const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0)
    const days = []

    // Padding for first week
    for (let i = 0; i < firstDay.getDay(); i++) {
      days.push(null)
    }

    for (let i = 1; i <= lastDay.getDate(); i++) {
      const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`
      days.push({ day: i, date: dateStr, record: records[dateStr] })
    }

    return days
  }

  const calendar = generateCalendar()

  return (
    <div className="p-4 space-y-6">
      {/* Monthly Overview */}
      <div className="bg-white rounded-3xl p-5">
        <h3 className="font-bold text-gray-800 mb-4">How Was Your Gut This Month?</h3>

        {/* Progress Bars */}
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-600">😄 Good days</span>
              <span className="font-medium text-green-600">{goodPercent}%</span>
            </div>
            <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-green-400 rounded-full" style={{ width: `${goodPercent}%` }} />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-600">😊 Okay days</span>
              <span className="font-medium text-yellow-600">{okayPercent}%</span>
            </div>
            <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-yellow-400 rounded-full" style={{ width: `${okayPercent}%` }} />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-600">😣 Bad days</span>
              <span className="font-medium text-red-600">{badPercent}%</span>
            </div>
            <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-red-400 rounded-full" style={{ width: `${badPercent}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* Weekly Trend */}
      <div className="bg-white rounded-3xl p-5">
        <h3 className="font-bold text-gray-800 mb-4">Weekly Trend</h3>
        <div className="flex justify-between items-end h-32">
          {last7Days.map((d, i) => (
            <div key={i} className="flex flex-col items-center gap-2">
              <div
                className="w-8 rounded-t-lg transition-all"
                style={{
                  height: `${(d.record?.score || 0)}%`,
                  backgroundColor: d.record?.score >= 70 ? '#A8E6CF' : d.record?.score >= 50 ? '#FFB84D' : '#FF6B6B'
                }}
              />
              <span className="text-xs text-gray-500">{d.day}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Weekly Emoji Chart */}
      <div className="bg-white rounded-3xl p-5">
        <h3 className="font-bold text-gray-800 mb-4">Weekly Mood</h3>
        <div className="flex justify-between">
          {last7Days.map((d, i) => (
            <div key={i} className="flex flex-col items-center gap-1">
              <span className="text-2xl">{d.record?.feeling || '➖'}</span>
              <span className="text-xs text-gray-500">{d.day}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Calendar */}
      <div className="bg-white rounded-3xl p-5">
        <h3 className="font-bold text-gray-800 mb-4">
          {new Date().toLocaleString('default', { month: 'long', year: 'numeric' })}
        </h3>
        <div className="grid grid-cols-7 gap-1 text-center">
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
            <div key={i} className="text-xs text-gray-400 py-1">{d}</div>
          ))}
          {calendar.map((d, i) => (
            <button
              key={i}
              onClick={() => d && setSelectedDate(d.date)}
              className={`aspect-square rounded-lg flex flex-col items-center justify-center text-sm transition-all ${
                !d ? '' :
                d.date === selectedDate ? 'bg-[#D4AF37] text-white' :
                d.record ? 'bg-gray-50' : ''
              }`}
            >
              {d && (
                <>
                  <span>{d.day}</span>
                  {d.record && <span className="text-xs">{d.record.feeling}</span>}
                </>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Selected Date Details */}
      {records[selectedDate] && (
        <div className="bg-[#A8E6CF]/30 rounded-3xl p-5">
          <h3 className="font-bold text-gray-800 mb-3">
            {new Date(selectedDate).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-3 text-center">
              <p className="text-xs text-gray-500">Score</p>
              <p className="text-2xl font-bold text-[#D4AF37]">{records[selectedDate].score}%</p>
            </div>
            <div className="bg-white rounded-xl p-3 text-center">
              <p className="text-xs text-gray-500">Mood</p>
              <p className="text-2xl">{records[selectedDate].feeling}</p>
            </div>
            <div className="bg-white rounded-xl p-3 text-center">
              <p className="text-xs text-gray-500">Movements</p>
              <p className="text-2xl font-bold">{records[selectedDate].stoolCount}</p>
            </div>
            <div className="bg-white rounded-xl p-3 text-center">
              <p className="text-xs text-gray-500">Status</p>
              <p className="text-lg">
                {records[selectedDate].score >= 70 ? '✅ Great' : records[selectedDate].score >= 50 ? '🆗 Okay' : '⚠️ Check'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Monthly Stats */}
      <div className="bg-white rounded-3xl p-5">
        <h3 className="font-bold text-gray-800 mb-4">Monthly Statistics</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-gray-50 rounded-xl p-4 text-center">
            <p className="text-3xl font-bold text-[#D4AF37]">{monthlyAvg}%</p>
            <p className="text-xs text-gray-500">Avg Score</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-4 text-center">
            <p className="text-3xl font-bold text-[#A8E6CF]">{thisMonth.length}</p>
            <p className="text-xs text-gray-500">Days Logged</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-4 text-center">
            <p className="text-3xl font-bold text-green-500">{goodDays}</p>
            <p className="text-xs text-gray-500">Good Days</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-4 text-center">
            <p className="text-3xl font-bold text-red-400">{badDays}</p>
            <p className="text-xs text-gray-500">Bad Days</p>
          </div>
        </div>
      </div>
    </div>
  )
}

// Insights Tab
function InsightsTab() {
  const [chatMessages, setChatMessages] = useState([
    { role: 'assistant', text: 'Hi! I\'m your GutBuddy AI. Ask me anything about gut health! 🌿' }
  ])
  const [input, setInput] = useState('')

  const sendMessage = () => {
    if (!input.trim()) return
    setChatMessages(prev => [...prev, { role: 'user', text: input }])

    // Simulate AI response
    setTimeout(() => {
      setChatMessages(prev => [...prev, {
        role: 'assistant',
        text: 'Thanks for your question! Based on your logs, I recommend staying hydrated and eating more fiber-rich foods. Would you like specific meal suggestions? 🥗'
      }])
    }, 1000)

    setInput('')
  }

  return (
    <div className="p-4 space-y-6">
      {/* Daily Report Card */}
      <div className="bg-white rounded-3xl p-5">
        <h3 className="font-bold text-gray-800 mb-4">📊 Daily Report Card</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-green-50 rounded-xl">
            <span>Hydration</span>
            <span className="text-green-600 font-bold">A 💧</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-xl">
            <span>Fiber Intake</span>
            <span className="text-yellow-600 font-bold">B 🥬</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-green-50 rounded-xl">
            <span>Consistency</span>
            <span className="text-green-600 font-bold">A 🎯</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-red-50 rounded-xl">
            <span>Stress Level</span>
            <span className="text-red-600 font-bold">C 😰</span>
          </div>
        </div>
      </div>

      {/* Bristol Stool Scale */}
      <div className="bg-white rounded-3xl p-5">
        <h3 className="font-bold text-gray-800 mb-4">🩺 Bristol Stool Scale</h3>
        <div className="space-y-2">
          {BRISTOL_SCALE.map(item => (
            <div
              key={item.type}
              className={`flex items-center gap-3 p-3 rounded-xl ${
                item.status === 'Ideal' ? 'bg-green-50' :
                item.status === 'Normal' ? 'bg-blue-50' : 'bg-orange-50'
              }`}
            >
              <span className="text-2xl">{item.emoji}</span>
              <div className="flex-1">
                <p className="font-medium">Type {item.type}</p>
                <p className="text-xs text-gray-500">{item.desc}</p>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full ${
                item.status === 'Ideal' ? 'bg-green-200 text-green-700' :
                item.status === 'Normal' ? 'bg-blue-200 text-blue-700' : 'bg-orange-200 text-orange-700'
              }`}>
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* AI Chat */}
      <div className="bg-white rounded-3xl p-5">
        <h3 className="font-bold text-gray-800 mb-4">🤖 Ask GutBuddy AI</h3>
        <div className="h-48 overflow-y-auto space-y-3 mb-4">
          {chatMessages.map((msg, i) => (
            <div
              key={i}
              className={`p-3 rounded-2xl max-w-[85%] ${
                msg.role === 'user'
                  ? 'bg-[#D4AF37] text-white ml-auto'
                  : 'bg-gray-100 text-gray-800'
              }`}
            >
              {msg.text}
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Ask about gut health..."
            className="flex-1 px-4 py-3 rounded-xl bg-gray-100 outline-none"
          />
          <button
            onClick={sendMessage}
            className="px-4 py-3 bg-[#D4AF37] text-white rounded-xl font-bold"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  )
}

// Profile Tab
function ProfileTab({ userProfile, exp, streak, badges }) {
  const currentLevel = LEVELS.slice().reverse().find(l => exp >= l.minExp) || LEVELS[0]
  const nextLevel = LEVELS[LEVELS.indexOf(currentLevel) + 1]
  const progress = nextLevel
    ? ((exp - currentLevel.minExp) / (nextLevel.minExp - currentLevel.minExp)) * 100
    : 100

  const plans = [
    { name: 'Basic', price: 'Free', features: ['Daily logging', 'Basic insights', 'Weekly reports'], color: 'gray' },
    { name: 'Pro', price: '$9.99/mo', features: ['AI analysis', 'Meal suggestions', 'Priority support', 'Advanced charts'], color: 'gold', popular: true },
    { name: 'Family', price: '$19.99/mo', features: ['Up to 5 profiles', 'All Pro features', 'Family insights', 'Shared goals'], color: 'mint' },
  ]

  return (
    <div className="p-4 space-y-6">
      {/* Profile Header */}
      <div className="bg-white rounded-3xl p-6 text-center">
        <div className="text-6xl mb-2">{currentLevel.emoji}</div>
        <h2 className="text-xl font-bold text-gray-800">{userProfile.name}</h2>
        <p className="text-[#D4AF37] font-medium">{currentLevel.name}</p>

        {/* EXP Bar */}
        <div className="mt-4">
          <div className="flex justify-between text-sm text-gray-500 mb-1">
            <span>{exp} EXP</span>
            {nextLevel && <span>{nextLevel.minExp} EXP</span>}
          </div>
          <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#D4AF37] to-[#F4CF67] rounded-full transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
          {nextLevel && (
            <p className="text-xs text-gray-500 mt-1">
              {nextLevel.minExp - exp} EXP to {nextLevel.name} {nextLevel.emoji}
            </p>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-3xl p-5 text-center">
          <div className="text-3xl mb-1">🔥</div>
          <p className="text-2xl font-bold text-[#D4AF37]">{streak}</p>
          <p className="text-sm text-gray-500">Day Streak</p>
        </div>
        <div className="bg-white rounded-3xl p-5 text-center">
          <div className="text-3xl mb-1">📝</div>
          <p className="text-2xl font-bold text-[#A8E6CF]">{Object.keys(badges).filter(b => badges[b]).length * 10 + streak}</p>
          <p className="text-sm text-gray-500">Total Logs</p>
        </div>
      </div>

      {/* Level Progress */}
      <div className="bg-white rounded-3xl p-5">
        <h3 className="font-bold text-gray-800 mb-4">🌱 Growth Journey</h3>
        <div className="flex justify-between">
          {LEVELS.map((level, i) => (
            <div
              key={i}
              className={`flex flex-col items-center ${exp >= level.minExp ? 'opacity-100' : 'opacity-30'}`}
            >
              <span className="text-2xl">{level.emoji}</span>
              <span className="text-xs text-gray-500 mt-1">{level.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Badges */}
      <div className="bg-white rounded-3xl p-5">
        <h3 className="font-bold text-gray-800 mb-4">🏆 Badges</h3>
        <div className="grid grid-cols-3 gap-3">
          {BADGES.map(badge => (
            <div
              key={badge.id}
              className={`p-3 rounded-xl text-center ${
                badges[badge.id] ? 'bg-[#A8E6CF]/30' : 'bg-gray-100 opacity-50'
              }`}
            >
              <div className="text-2xl mb-1">{badge.emoji}</div>
              <p className="text-xs font-medium">{badge.name}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Subscription Plans */}
      <div className="bg-white rounded-3xl p-5">
        <h3 className="font-bold text-gray-800 mb-4">💎 Subscription Plans</h3>
        <div className="space-y-3">
          {plans.map(plan => (
            <div
              key={plan.name}
              className={`p-4 rounded-2xl border-2 ${
                plan.popular ? 'border-[#D4AF37] bg-[#D4AF37]/5' : 'border-gray-200'
              }`}
            >
              <div className="flex justify-between items-center mb-2">
                <div>
                  <h4 className="font-bold text-gray-800">{plan.name}</h4>
                  <p className="text-[#D4AF37] font-bold">{plan.price}</p>
                </div>
                {plan.popular && (
                  <span className="bg-[#D4AF37] text-white text-xs px-2 py-1 rounded-full">Popular</span>
                )}
              </div>
              <ul className="text-sm text-gray-600 space-y-1">
                {plan.features.map((f, i) => (
                  <li key={i}>✓ {f}</li>
                ))}
              </ul>
              <button className={`w-full mt-3 py-2 rounded-xl font-medium ${
                plan.popular
                  ? 'bg-[#D4AF37] text-white'
                  : 'bg-gray-100 text-gray-700'
              }`}>
                {plan.price === 'Free' ? 'Current Plan' : 'Upgrade'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// Main App
function App() {
  const [isOnboarded, setIsOnboarded] = useState(false)
  const [userProfile, setUserProfile] = useState({})
  const [activeTab, setActiveTab] = useState('home')
  const [records, setRecords] = useState(generateSampleData())
  const [exp, setExp] = useState(250)
  const [streak, setStreak] = useState(7)
  const [badges, setBadges] = useState({ first_log: true, week_streak: true })
  const [showAnalysis, setShowAnalysis] = useState(false)

  const handleOnboardingComplete = (data) => {
    setUserProfile(data)
    setIsOnboarded(true)
  }

  const tabs = [
    { id: 'home', label: 'Home', emoji: '🏠' },
    { id: 'log', label: 'Log', emoji: '📝' },
    { id: 'history', label: 'History', emoji: '📊' },
    { id: 'insights', label: 'Insights', emoji: '💡' },
    { id: 'profile', label: 'Profile', emoji: '👤' },
  ]

  // Analysis Modal
  const AnalysisModal = () => (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl p-6 max-w-sm w-full">
        <div className="text-center">
          <div className="text-6xl mb-4">📸</div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">Quick Stool Analysis</h3>
          <p className="text-gray-500 mb-6">Take or upload a photo for AI analysis</p>
          <div className="space-y-3">
            <button className="w-full py-3 bg-[#D4AF37] text-white rounded-xl font-medium">
              📷 Take Photo
            </button>
            <button className="w-full py-3 bg-gray-100 text-gray-700 rounded-xl font-medium">
              🖼️ Upload from Gallery
            </button>
            <button
              onClick={() => setShowAnalysis(false)}
              className="w-full py-3 text-gray-500 font-medium"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  )

  if (!isOnboarded) {
    return (
      <div className="min-h-screen bg-[#FFF9F0] flex justify-center">
        <div className="w-full max-w-[430px]">
          <Onboarding onComplete={handleOnboardingComplete} />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#FFF9F0] flex justify-center">
      <div className="w-full max-w-[430px] flex flex-col min-h-screen">
        {/* Header */}
        <header className="bg-white p-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-800">
              {activeTab === 'home' && `Hi, ${userProfile.name}! 👋`}
              {activeTab === 'log' && 'Daily Log 📝'}
              {activeTab === 'history' && 'History 📊'}
              {activeTab === 'insights' && 'Insights 💡'}
              {activeTab === 'profile' && 'Profile 👤'}
            </h1>
            {activeTab === 'home' && (
              <p className="text-sm text-gray-500">How's your gut today?</p>
            )}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg">🔥 {streak}</span>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-auto pb-20">
          {activeTab === 'home' && (
            <HomeTab records={records} onQuickAnalysis={() => setShowAnalysis(true)} />
          )}
          {activeTab === 'log' && (
            <LogTab records={records} setRecords={setRecords} />
          )}
          {activeTab === 'history' && (
            <HistoryTab records={records} />
          )}
          {activeTab === 'insights' && (
            <InsightsTab />
          )}
          {activeTab === 'profile' && (
            <ProfileTab userProfile={userProfile} exp={exp} streak={streak} badges={badges} />
          )}
        </main>

        {/* Tab Bar */}
        <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white border-t border-gray-100 px-2 py-2">
          <div className="flex justify-around">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center py-2 px-3 rounded-xl transition-all ${
                  activeTab === tab.id
                    ? 'text-[#D4AF37]'
                    : 'text-gray-400'
                }`}
              >
                <span className="text-2xl">{tab.emoji}</span>
                <span className="text-xs mt-1">{tab.label}</span>
              </button>
            ))}
          </div>
        </nav>

        {/* Analysis Modal */}
        {showAnalysis && <AnalysisModal />}
      </div>
    </div>
  )
}

export default App
