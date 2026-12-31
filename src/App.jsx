import { useEffect, useMemo, useState } from 'react'
import './App.css'

const lessons = {
  'Variables': {
    title: 'Variables',
    intro: 'A variable gives a name to a value so you can reuse it in your program.',
    example: 'name = "Ada"\nprint(name)',
    tip: 'Think of a variable as a labeled box. The name points to the value inside.',
    challenge: 'Assign the value 10 to a variable named score.',
    answerPattern: /^score\s*=\s*10$/i,
  },
  'Data Types': {
    title: 'Data Types',
    intro: 'Python uses different types to represent text, whole numbers, decimals, and true/false values.',
    example: 'name = "Sam"   # str\nage = 16       # int\nscore = 9.5    # float\nactive = True  # bool',
    tip: 'Use type(value) when you want to check a value’s data type.',
    challenge: 'Store the text Hello in a variable named greeting.',
    answerPattern: /^greeting\s*=\s*["']Hello["']$/i,
  },
  'Conditions': {
    title: 'Conditions',
    intro: 'Conditions let your program make decisions using if, elif, and else.',
    example: 'age = 18\nif age >= 18:\n    print("Adult")\nelse:\n    print("Minor")',
    tip: 'A condition is an expression that evaluates to True or False.',
    challenge: 'Write a comparison that checks whether age is at least 18.',
    answerPattern: /^age\s*>=\s*18$/,
  },
  'Loops': {
    title: 'Loops',
    intro: 'Loops repeat code so you do not have to write the same instructions again.',
    example: 'for number in range(1, 4):\n    print(number)',
    tip: 'range(1, 4) produces 1, 2, and 3.',
    challenge: 'Write a for loop that repeats three times.',
    answerPattern: /^for\s+[a-z_]\w*\s+in\s+range\(\s*3\s*\)\s*:?$/i,
  },
  'Functions': {
    title: 'Functions',
    intro: 'A function is a reusable block of code that performs a specific task.',
    example: 'def greet(name):\n    return "Hello " + name\n\nprint(greet("Sam"))',
    tip: 'Parameters receive input; a return statement sends a result back.',
    challenge: 'Start a function named greet.',
    answerPattern: /^def\s+greet\s*\(\s*(?:[a-z_]\w*(?:\s*,\s*[a-z_]\w*)*)?\s*\)\s*:?$/i,
  },
  'Strings': {
    title: 'Strings',
    intro: 'A string is text in Python. Use quotes to create one, then combine or inspect text values.',
    example: 'first = "Hello"\nsecond = "Python"\nprint(first + ", " + second + "!")',
    tip: 'Single and double quotes both work. Use an f-string to place values inside text.',
    challenge: 'Store Hello, Python! in a variable named message.',
    answerPattern: /^message\s*=\s*["']Hello,\s*Python!["']$/i,
  },
  'Lists': {
    title: 'Lists',
    intro: 'A list keeps multiple values together in a specific order. Lists can be changed after they are created.',
    example: 'colors = ["red", "blue"]\ncolors.append("green")\nprint(colors[0])',
    tip: 'List positions start at 0, so colors[0] gets the first item.',
    challenge: 'Create a list named colors containing red and blue.',
    answerPattern: /^colors\s*=\s*\[\s*["']red["']\s*,\s*["']blue["']\s*\]$/i,
  },
  'Dictionaries': {
    title: 'Dictionaries',
    intro: 'A dictionary stores related information as key-value pairs, making values easy to look up by name.',
    example: 'student = {"name": "Ada", "level": "beginner"}\nprint(student["name"])',
    tip: 'Use a key inside square brackets to retrieve its value.',
    challenge: 'Create a dictionary named student with the key name set to Ada.',
    answerPattern: /^student\s*=\s*\{\s*["']name["']\s*:\s*["']Ada["']\s*\}$/i,
  },
  'User Input': {
    title: 'User Input',
    intro: 'The input function pauses your program and lets a person type a response.',
    example: 'name = input("What is your name? ")\nprint("Welcome, " + name)',
    tip: 'input() returns text. Convert it with int() when you need a whole number.',
    challenge: 'Ask the user for their name and save it in a variable named name.',
    answerPattern: /^name\s*=\s*input\(\s*\)$/i,
  },
  'Debugging': {
    title: 'Debugging',
    intro: 'Debugging means finding and fixing mistakes. Read error messages carefully and check your code one step at a time.',
    example: '# Before: print("Hello)\n# After:\nprint("Hello")',
    tip: 'Check spelling, matching quotes and brackets, and indentation first.',
    challenge: 'Print the word Hello with matching quotes.',
    answerPattern: /^print\(\s*["']Hello["']\s*\)$/i,
  },
}

const questions = [
  { topic: 'Variables', prompt: 'Which line stores the number 10 in a variable named score?', options: ['print(10)', 'score = 10', '10 == score', 'score = "10"'], answer: 1, explanation: 'score = 10 assigns the integer 10 to a variable named score.' },
  { topic: 'Data Types', prompt: 'What is the data type of "Hello"?', options: ['Integer', 'Float', 'String', 'Boolean'], answer: 2, explanation: 'Text surrounded by quotes is a string, often abbreviated as str.' },
  { topic: 'Conditions', prompt: 'What will print(5 > 3) display?', options: ['False', 'True', '5', 'Error'], answer: 1, explanation: '5 is greater than 3, so the comparison evaluates to True.' },
  { topic: 'Loops', prompt: 'How many numbers does range(1, 5) include?', options: ['3', '4', '5', '6'], answer: 1, explanation: 'range(1, 5) includes 1, 2, 3, and 4 — exactly four numbers.' },
  { topic: 'Functions', prompt: 'Which keyword creates a function in Python?', options: ['func', 'define', 'def', 'function'], answer: 2, explanation: 'Python uses the def keyword followed by the function name.' },
  { topic: 'Variables', prompt: 'Which variable name follows Python naming rules?', options: ['first-name', '2nd_score', 'first_name', 'first name'], answer: 2, explanation: 'Python variable names can use letters, numbers, and underscores, but cannot start with a number or contain spaces and hyphens.' },
  { topic: 'Data Types', prompt: 'Which value is a Boolean?', options: ['"True"', 'True', '1.0', '"False"'], answer: 1, explanation: 'True without quotes is a Boolean value. Quoted values are strings.' },
  { topic: 'Conditions', prompt: 'Which operator checks whether two values are equal?', options: ['=', '==', '!=', '>='], answer: 1, explanation: 'Use == to compare values for equality. A single = assigns a value.' },
  { topic: 'Loops', prompt: 'What does the break keyword do inside a loop?', options: ['Skips one iteration', 'Ends the loop', 'Restarts the loop', 'Pauses the program'], answer: 1, explanation: 'break exits the nearest enclosing loop immediately.' },
  { topic: 'Functions', prompt: 'What does return do inside a function?', options: ['Repeats the function', 'Displays text automatically', 'Sends a result back to the caller', 'Creates a variable'], answer: 2, explanation: 'return sends a value from the function back to the code that called it.' },
]

const shuffledQuestionOrder = (previousLast = -1) => {
  const order = questions.map((_, index) => index)
  for (let index = order.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1))
    ;[order[index], order[swapIndex]] = [order[swapIndex], order[index]]
  }
  if (order.length > 1 && order[0] === previousLast) {
    ;[order[0], order[1]] = [order[1], order[0]]
  }
  return order
}

function App() {
  const savedTheme = localStorage.getItem('pytutor-theme')
  const initialTheme = ['violet', 'ocean', 'forest', 'sunset'].includes(savedTheme) ? savedTheme : 'violet'
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('pytutor-profile')
    return saved ? JSON.parse(saved) : { name: 'Alex', level: 'Beginner', topic: 'Variables' }
  })
  const [onboarding, setOnboarding] = useState(false)
  const [mode, setMode] = useState('Learn')
  const [messages, setMessages] = useState([
    { role: 'tutor', text: 'Hi Alex! I’m ready to help you learn Python. Which concept would you like to explore?' },
  ])
  const [input, setInput] = useState('')
  const [practiceIndex, setPracticeIndex] = useState(0)
  const [practiceOrder, setPracticeOrder] = useState(() => shuffledQuestionOrder())
  const [quizIndex, setQuizIndex] = useState(0)
  const [quizOrder, setQuizOrder] = useState(() => shuffledQuestionOrder())
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [quizResult, setQuizResult] = useState(null)
  const [quizAnswer, setQuizAnswer] = useState(null)
  const [quizAnswered, setQuizAnswered] = useState(false)
  const [isTutorTyping, setIsTutorTyping] = useState(false)
  const [codeAnswer, setCodeAnswer] = useState('')
  const [codeResult, setCodeResult] = useState(null)
  const [stats, setStats] = useState(() => {
    const saved = localStorage.getItem('pytutor-stats')
    return saved ? JSON.parse(saved) : { attempted: 0, correct: 0 }
  })
  const [completed, setCompleted] = useState(() => {
    const saved = localStorage.getItem('pytutor-completed')
    return saved ? JSON.parse(saved) : []
  })
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [view, setView] = useState('home')
  const [theme, setTheme] = useState(initialTheme)
  const [darkAppearance, setDarkAppearance] = useState(() => localStorage.getItem('pytutor-dark') === 'true' || savedTheme === 'midnight')
  const [themePickerOpen, setThemePickerOpen] = useState(false)
  const [openDetails, setOpenDetails] = useState(true)
  const [syncStatus, setSyncStatus] = useState('local')

  useEffect(() => {
    localStorage.setItem('pytutor-profile', JSON.stringify(profile))
  }, [profile])
  useEffect(() => {
    localStorage.setItem('pytutor-theme', theme)
  }, [theme])
  useEffect(() => {
    localStorage.setItem('pytutor-dark', String(darkAppearance))
  }, [darkAppearance])
  useEffect(() => {
    localStorage.setItem('pytutor-stats', JSON.stringify(stats))
  }, [stats])
  useEffect(() => {
    localStorage.setItem('pytutor-completed', JSON.stringify(completed))
  }, [completed])

  const lesson = lessons[profile.topic]
  const lessonNumber = Object.keys(lessons).indexOf(profile.topic) + 1
  const practiceQuestion = questions[practiceOrder[practiceIndex]]
  const quizQuestion = questions[quizOrder[quizIndex]]
  const progress = useMemo(() => {
    if (!stats.attempted) return 0
    return Math.round((stats.correct / stats.attempted) * 100)
  }, [stats])

  const sendMessage = (suggestedText) => {
    const text = (suggestedText || input).trim()
    if (!text) return

    const normalized = text.toLowerCase()
    let reply
    if (normalized.includes('variable')) {
      reply = 'A variable is a named container for a value. Try: score = 10. The name score now refers to the value 10.'
    } else if (normalized.includes('loop')) {
      reply = 'A loop repeats instructions. A for loop is great for a known number of repetitions: for i in range(3): print(i)'
    } else if (normalized.includes('function')) {
      reply = 'A function is reusable code. Start with def, give it a name, and use parentheses for inputs: def greet(name): return "Hello " + name'
    } else if (normalized.includes('condition') || normalized.includes('if')) {
      reply = 'An if statement runs code only when its condition is True. For example: if score >= 10: print("Great!")'
    } else if (normalized.includes('list')) {
      reply = 'A list stores multiple values in order: fruits = ["apple", "banana", "pear"]. You can access one with fruits[0].'
    } else if (normalized.includes('answer') || normalized.includes('give up')) {
      reply = 'Before I give the answer, try breaking the problem into one small step. What part is unclear?'
    } else {
      reply = `Let’s work through that step by step. In the context of ${profile.topic}, start by identifying the input, the operation, and the expected output. Would you like a simple example or a practice question?`
    }

    setMessages((current) => [...current, { role: 'learner', text }])
    setInput('')
    setIsTutorTyping(true)
    window.setTimeout(() => {
      setMessages((current) => [...current, { role: 'tutor', text: reply }])
      setIsTutorTyping(false)
    }, 650)
  }

  const startPractice = () => {
    setMode('Practice')
    setPracticeOrder(shuffledQuestionOrder())
    setPracticeIndex(0)
    setSelectedAnswer(null)
    setQuizResult(null)
  }

  const startQuiz = () => {
    setMode('Quiz')
    setQuizOrder(shuffledQuestionOrder())
    setQuizIndex(0)
    setQuizAnswer(null)
    setQuizAnswered(false)
  }

  const answerQuestion = (index) => {
    setSelectedAnswer(index)
  }

  const submitAnswer = () => {
    if (selectedAnswer === null) return
    const question = practiceQuestion
    const correct = selectedAnswer === question.answer
    setStats((current) => ({ attempted: current.attempted + 1, correct: current.correct + (correct ? 1 : 0) }))
    setQuizResult(correct ? 'correct' : 'incorrect')
  }

  const nextQuestion = () => {
    if (practiceIndex === practiceOrder.length - 1) {
      setPracticeOrder(shuffledQuestionOrder(practiceOrder[practiceIndex]))
      setPracticeIndex(0)
    } else {
      setPracticeIndex((current) => current + 1)
    }
    setSelectedAnswer(null)
    setQuizResult(null)
  }

  const submitQuizAnswer = () => {
    if (quizAnswer === null) return
    const correct = quizAnswer === questions[quizOrder[quizIndex]].answer
    setQuizAnswered(true)
    setStats((current) => ({
      attempted: current.attempted + 1,
      correct: current.correct + (correct ? 1 : 0),
    }))
  }

  const nextQuizQuestion = () => {
    if (quizIndex === quizOrder.length - 1) {
      setQuizOrder(shuffledQuestionOrder(quizOrder[quizIndex]))
      setQuizIndex(0)
    } else {
      setQuizIndex((current) => current + 1)
    }
    setQuizAnswer(null)
    setQuizAnswered(false)
  }

  const checkCode = () => {
    const normalized = codeAnswer
      .trim()
      .replace(/^>>>\s*/, '')
      .replace(/\s+#.*$/, '')
      .replace(/\s+/g, ' ')
    const correct = lesson.answerPattern.test(normalized)
    setCodeResult(correct)
  }

  const syncProgress = async () => {
    const webAppUrl = import.meta.env.VITE_GOOGLE_SHEETS_WEB_APP_URL
    const payload = {
      sheetName: import.meta.env.VITE_GOOGLE_SHEETS_TAB || 'LearnerProgress',
      profile,
      stats,
      completed,
      accuracy: progress,
      updatedAt: new Date().toISOString(),
    }

    if (!webAppUrl) {
      setSyncStatus('setup-needed')
      return
    }

    setSyncStatus('syncing')
    try {
      await fetch(webAppUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
      })
      setSyncStatus('synced')
    } catch {
      setSyncStatus('sync-error')
    }
  }

  const selectTopic = (topic) => {
    setProfile((current) => ({ ...current, topic }))
    setMessages((current) => [
      ...current,
      { role: 'tutor', text: `Great choice. Let’s study ${topic}. ${lessons[topic].intro}` },
    ])
  }

  const completeLesson = () => {
    setCompleted((current) => current.includes(profile.topic) ? current : [...current, profile.topic])
    setMessages((current) => [
      ...current,
      { role: 'tutor', text: `Nice work completing ${profile.topic}! Would you like to try one practice question?` },
    ])
  }

  return (
    <main className={`app-shell theme-${theme} ${darkAppearance ? 'dark-appearance' : ''} ${sidebarCollapsed ? 'collapsed' : ''} ${view === 'home' ? 'home-mode' : ''}`}>
      {view === 'home' ? (
        <HomePage
          name={profile.name}
          completed={completed}
          theme={theme}
          setTheme={setTheme}
          darkAppearance={darkAppearance}
          setDarkAppearance={setDarkAppearance}
          themePickerOpen={themePickerOpen}
          setThemePickerOpen={setThemePickerOpen}
          onStart={(topic) => {
            setProfile((current) => ({ ...current, topic }))
            setView('learning')
          }}
        />
      ) : (
      <>
      <aside className="sidebar">
        <button className="collapse-button" aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'} onClick={() => setSidebarCollapsed((current) => !current)}>
          {sidebarCollapsed ? '›' : '‹'}
        </button>
        <div className="brand">
          <div className="brand-mark">Py</div>
          <div>
            <strong>PyTutor</strong>
            <span>AI learning assistant</span>
          </div>
        </div>

        <div className="profile-card">
          <div className="avatar">{profile.name.charAt(0).toUpperCase()}</div>
          <div>
            <strong>{profile.name}</strong>
            <span>{profile.level} learner</span>
          </div>
          <button className="icon-button" aria-label="Edit profile" onClick={() => setOnboarding(true)}>•••</button>
        </div>

        <nav className="mode-nav" aria-label="Learning modes">
          {['Learn', 'Practice', 'Quiz'].map((item) => (
            <button key={item} className={mode === item ? 'active' : ''} onClick={() => item === 'Practice' ? startPractice() : item === 'Quiz' ? startQuiz() : setMode(item)}>
              <span className={`mode-icon ${item.toLowerCase()}`}>{item === 'Learn' ? '▥' : item === 'Practice' ? '✎' : '✓'}</span>
              {item}
            </button>
          ))}
        </nav>

        <div className="topics">
          <div className="section-heading"><span>Course</span><span>Python Basics</span></div>
          {Object.keys(lessons).map((topic, index) => (
            <button key={topic} className={`topic ${profile.topic === topic ? 'selected' : ''}`} onClick={() => selectTopic(topic)}>
              <span className={`topic-status ${completed.includes(topic) ? 'done' : ''}`}>{completed.includes(topic) ? '✓' : index + 1}</span>
              <span>{topic}</span>
            </button>
          ))}
        </div>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div>
            <div className="breadcrumb">Python Basics <span>/</span> {profile.topic}</div>
            <h1>{mode === 'Learn' ? lesson.title : mode === 'Practice' ? 'Practice Mode' : 'Knowledge Check'}</h1>
          </div>
          <div className="top-actions">
            <button className="home-back" onClick={() => setView('home')}>← Home</button>
            <ThemePicker theme={theme} setTheme={setTheme} darkAppearance={darkAppearance} setDarkAppearance={setDarkAppearance} open={themePickerOpen} setOpen={setThemePickerOpen} />
            <button className={`sync-button ${syncStatus}`} onClick={syncProgress} title="Sync progress to Google Sheets">
              {syncStatus === 'syncing' ? 'Syncing…' : syncStatus === 'synced' ? '✓ Synced' : syncStatus === 'setup-needed' ? 'Setup sync' : syncStatus === 'sync-error' ? 'Retry sync' : 'Save progress'}
            </button>
            <button className="streak">🔥 <strong>3</strong> day streak</button>
            <div className="avatar small">{profile.name.charAt(0).toUpperCase()}</div>
          </div>
        </header>

        {mode === 'Learn' && (
          <div className="learn-layout">
            <section className="lesson-card">
              <div className="lesson-kicker"><span>LESSON {String(lessonNumber).padStart(2, '0')}</span><span>{profile.level}</span></div>
              <h2>{lesson.title}</h2>
              <p>{lesson.intro}</p>
              <div className="lesson-overview">
                <div><span>Progress</span><strong>{completed.includes(profile.topic) ? 'Complete' : 'In progress'}</strong></div>
                <div><span>Difficulty</span><strong>{profile.level}</strong></div>
                <div><span>Time</span><strong>8 min</strong></div>
                <div><span>Skill points</span><strong>+20 XP</strong></div>
              </div>
              <button className="details-toggle" aria-expanded={openDetails} onClick={() => setOpenDetails((current) => !current)}>
                <span><strong>Lesson objectives</strong><small>What you will learn</small></span>
                <b>{openDetails ? '−' : '+'}</b>
              </button>
              {openDetails && (
                <div className="objectives">
                  <div><span>01</span><p><strong>Understand the concept</strong><small>Read the plain-language explanation</small></p></div>
                  <div><span>02</span><p><strong>Study an example</strong><small>Inspect how Python uses it</small></p></div>
                  <div><span>03</span><p><strong>Apply your knowledge</strong><small>Complete the code exercise</small></p></div>
                </div>
              )}
              <div className="code-block">
                <div className="code-header"><span>Python</span><button onClick={() => navigator.clipboard?.writeText(lesson.example)}>Copy</button></div>
                <pre>{lesson.example}</pre>
              </div>
              <div className="tip"><span>💡</span><p><strong>Remember</strong>{lesson.tip}</p></div>
              <div className="try-box">
                <div>
                  <strong>Try it yourself</strong>
                  <span>{lesson.challenge}</span>
                </div>
                <div className="try-input">
                  <code>{'>>> '}</code>
                  <input
                    value={codeAnswer}
                    onChange={(event) => { setCodeAnswer(event.target.value); setCodeResult(null) }}
                    onKeyDown={(event) => event.key === 'Enter' && checkCode()}
                    placeholder="Type Python code"
                  />
                  <button onClick={checkCode}>Run</button>
                </div>
                {codeResult !== null && (
                  <p className={`code-result ${codeResult ? 'pass' : 'fail'}`}>
                    {codeResult ? '✓ Nice work! Your answer is correct.' : `Not quite yet. Hint: ${lesson.challenge}`}
                  </p>
                )}
              </div>
              <button className="primary-button" onClick={completeLesson}>Mark as complete <span>→</span></button>
            </section>
            <ChatPanel messages={messages} input={input} setInput={setInput} sendMessage={sendMessage} isTyping={isTutorTyping} />
          </div>
        )}

        {mode === 'Practice' && (
          <div className="practice-layout">
            <PracticeCard question={practiceQuestion} selected={selectedAnswer} result={quizResult} onSelect={answerQuestion} onSubmit={submitAnswer} onNext={nextQuestion} />
            <ChatPanel messages={messages} input={input} setInput={setInput} sendMessage={sendMessage} isTyping={isTutorTyping} />
          </div>
        )}

        {mode === 'Quiz' && (
          <div className="quiz-layout">
            <section className="summary-card">
              <div className="quiz-progress">
                <span>Question {quizIndex + 1} of {questions.length}</span>
                <div><i style={{ width: `${((quizIndex + 1) / questions.length) * 100}%` }} /></div>
              </div>
              <h2>{quizQuestion.prompt}</h2>
              <div className="options quiz-options">
                {quizQuestion.options.map((option, index) => (
                  <button
                    key={option}
                    className={`${quizAnswer === index ? 'selected' : ''} ${quizAnswered && index === quizQuestion.answer ? 'correct' : ''} ${quizAnswered && quizAnswer === index && quizAnswer !== quizQuestion.answer ? 'incorrect' : ''}`}
                    onClick={() => !quizAnswered && setQuizAnswer(index)}
                  >
                    <span>{String.fromCharCode(65 + index)}</span>{option}
                  </button>
                ))}
              </div>
              {quizAnswered && (
                <div className={`feedback ${quizAnswer === quizQuestion.answer ? 'correct' : 'incorrect'}`}>
                  <strong>{quizAnswer === quizQuestion.answer ? 'Correct! Nicely done.' : 'Good try — let’s learn from this.'}</strong>
                  <p>{quizQuestion.explanation}</p>
                </div>
              )}
              <button className="primary-button" disabled={!quizAnswered && quizAnswer === null} onClick={quizAnswered ? nextQuizQuestion : submitQuizAnswer}>
                {quizAnswered ? 'Next question' : 'Submit answer'} <span>→</span>
              </button>
              <div className="stats">
                <div><strong>{stats.attempted}</strong><span>Attempted</span></div>
                <div><strong>{stats.correct}</strong><span>Correct</span></div>
                <div><strong>{completed.length}</strong><span>Lessons done</span></div>
              </div>
              <div className="progress-ring" style={{ '--progress': `${progress * 3.6}deg` }}><strong>{progress}%</strong><span>accuracy</span></div>
            </section>
            <ChatPanel messages={messages} input={input} setInput={setInput} sendMessage={sendMessage} isTyping={isTutorTyping} />
          </div>
        )}
      </section>

      {onboarding && (
        <div className="modal-backdrop" onMouseDown={() => setOnboarding(false)}>
          <form className="profile-modal" onSubmit={(event) => { event.preventDefault(); setOnboarding(false) }} onMouseDown={(event) => event.stopPropagation()}>
            <h2>Learner profile</h2>
            <label>Name<input value={profile.name} onChange={(event) => setProfile({ ...profile, name: event.target.value })} /></label>
            <label>Level<select value={profile.level} onChange={(event) => setProfile({ ...profile, level: event.target.value })}><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select></label>
            <button className="primary-button" type="submit">Save profile</button>
          </form>
        </div>
      )}
      </>
      )}
    </main>
  )
}

function ThemePicker({ theme, setTheme, darkAppearance, setDarkAppearance, open, setOpen }) {
  const palettes = [
    ['violet', 'Violet', darkAppearance ? '#a69afc' : '#6558d9'],
    ['ocean', 'Ocean', darkAppearance ? '#59c3e2' : '#1685a5'],
    ['forest', 'Forest', darkAppearance ? '#68c996' : '#31805e'],
    ['sunset', 'Sunset', darkAppearance ? '#ffad7e' : '#d97548'],
  ]

  return (
    <div className="theme-picker">
      <button className="theme-button" aria-label="Choose a color theme" aria-expanded={open} onClick={() => setOpen((current) => !current)}>◐ <span>Theme</span></button>
      {open && (
        <div className="theme-menu" role="group" aria-label="Color themes">
          <button className="appearance-toggle" aria-pressed={darkAppearance} onClick={() => setDarkAppearance((current) => !current)}>
            <span className="appearance-icon">{darkAppearance ? '☾' : '☀'}</span>
            <span className="appearance-label">Dark appearance</span>
            <i className={`switch ${darkAppearance ? 'on' : ''}`} />
          </button>
          <div className="theme-menu-divider" />
          {palettes.map(([value, label, swatch]) => (
            <button key={value} className={theme === value ? 'selected' : ''} onClick={() => { setTheme(value); setOpen(false) }}>
              <i style={{ background: swatch }} />{label}{theme === value && <span>✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

function HomePage({ name, completed, theme, setTheme, darkAppearance, setDarkAppearance, themePickerOpen, setThemePickerOpen, onStart }) {
  const topics = Object.keys(lessons)
  const progress = Math.round((completed.length / topics.length) * 100)

  return (
    <div className="home-page">
      <header className="home-nav">
        <a className="brand home-brand" href="#" onClick={(event) => event.preventDefault()}>
          <div className="brand-mark">Py</div>
          <div><strong>PyTutor</strong><span>LEARN BY DOING</span></div>
        </a>
        <nav>
          <a href="#course">Learning path</a>
          <a href="#how-it-works">How it works</a>
        </nav>
        <div className="home-nav-actions">
          <ThemePicker theme={theme} setTheme={setTheme} darkAppearance={darkAppearance} setDarkAppearance={setDarkAppearance} open={themePickerOpen} setOpen={setThemePickerOpen} />
          <button className="home-nav-cta" onClick={() => onStart('Variables')}>Open tutor <span>↗</span></button>
        </div>
      </header>

      <section className="home-hero">
        <div className="hero-copy">
          <div className="hero-eyebrow"><span className="hero-sparkle">✦</span> YOUR PERSONAL PYTHON COACH</div>
          <h1>Big coding energy.<br /><span>Small steps.</span></h1>
          <p>Learn Python from zero with bite-sized lessons, hands-on practice, and a tutor that meets you where you are.</p>
          <div className="hero-actions">
            <button className="hero-primary" onClick={() => onStart('Variables')}>Start learning <span>→</span></button>
            <a className="hero-secondary" href="#course"><span className="play-icon">↓</span> Explore the course</a>
          </div>
          <div className="hero-proof"><div className="proof-avatars"><span>A</span><span>J</span><span>M</span></div><p><strong>Made for curious beginners</strong><small>No experience needed · Learn at your pace</small></p></div>
        </div>

        <div className="hero-art" aria-label="Interactive Python lesson preview">
          <div className="art-glow" />
          <div className="float-chip chip-top"><span>✦</span> You’ve got this!</div>
          <div className="code-preview">
            <div className="preview-top"><div className="window-dots"><i /><i /><i /></div><span>YOUR FIRST PYTHON WIN</span><b>● LIVE</b></div>
            <div className="preview-code">
              <span className="code-line"><i>1</i><b className="code-purple">name</b> <em>=</em> <strong>"{name || 'Alex'}"</strong></span>
              <span className="code-line"><i>2</i><b className="code-purple">print</b><em>(</em><b>f</b><strong>"Hello, {'{'}name{'}'}!"</strong><em>)</em></span>
              <span className="code-line blank"><i>3</i></span>
              <span className="code-output"><i>↳</i> Hello, {name || 'Alex'}!</span>
            </div>
            <div className="preview-footer"><span><i /> All systems go</span><span>Run it again <b>↻</b></span></div>
          </div>
          <div className="float-card streak-card"><span className="streak-emoji">🔥</span><div><strong>3 day streak</strong><small>Little by little adds up</small></div></div>
          <div className="float-card xp-card"><span className="xp-icon">✦</span><div><strong>+20 XP</strong><small>First lesson unlocked</small></div></div>
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
        </div>
      </section>

      <section className="home-stats">
        <div><strong>{topics.length}</strong><span>beginner-friendly topics</span></div>
        <div><strong>10</strong><span>quick practice questions</span></div>
        <div><strong>∞</strong><span>ways to learn at your pace</span></div>
        <div className="stats-note"><span>✦</span> A little progress, every day.</div>
      </section>

      <section className="course-section" id="course">
        <div className="course-heading">
          <div><span className="section-eyebrow">YOUR LEARNING PATH</span><h2>Python, made approachable.</h2><p>Five core ideas. Clear examples. Plenty of practice.</p></div>
          <button className="course-start" onClick={() => onStart('Variables')}>Jump into lesson one <span>→</span></button>
        </div>
        <div className="course-card">
          <div className="course-card-top">
            <div className="course-icon">Py</div>
            <div className="course-title"><span>BEGINNER COURSE · ABOUT 80 MIN</span><h3>Python Foundations</h3><p>Your first steps toward writing real code.</p></div>
            <div className="course-completion"><strong>{progress}%</strong><span>course progress</span></div>
          </div>
          <div className="course-progress"><i style={{ width: `${progress}%` }} /></div>
          <div className="lesson-list">
            {topics.map((topic, index) => (
              <button key={topic} className="lesson-row" onClick={() => onStart(topic)}>
                <span className={`lesson-number ${completed.includes(topic) ? 'finished' : ''}`}>{completed.includes(topic) ? '✓' : `0${index + 1}`}</span>
                <span className="lesson-row-info"><strong>{topic}</strong><small>{index === 0 ? 'Give values a name and use them' : lessons[topic].intro}</small></span>
                <span className="lesson-time">{index === 0 ? '6' : '8'} min</span><span className="lesson-arrow">↗</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="how-section" id="how-it-works">
        <div><span className="section-eyebrow">A BETTER WAY TO BEGIN</span><h2>Learn it. Try it. Get it.</h2></div>
        <div className="how-steps">
          <article><span>01</span><div className="step-icon">✦</div><h3>Understand</h3><p>Get a clear explanation without the jargon.</p></article>
          <article><span>02</span><div className="step-icon">⌘</div><h3>Experiment</h3><p>Write a little code and see what happens.</p></article>
          <article><span>03</span><div className="step-icon">↗</div><h3>Build confidence</h3><p>Practice, get feedback, and keep moving forward.</p></article>
        </div>
      </section>

      <footer className="home-footer"><a className="brand home-brand" href="#" onClick={(event) => event.preventDefault()}><div className="brand-mark">Py</div><div><strong>PyTutor</strong><span>ONE LINE AT A TIME.</span></div></a><span>Curiosity looks good on you, {name}.</span><button onClick={() => onStart('Variables')}>Let’s start learning ↑</button></footer>
    </div>
  )
}

function ChatPanel({ messages, input, setInput, sendMessage, isTyping }) {
  return (
    <section className="chat-panel">
      <div className="chat-header"><div><span className="online-dot"></span><strong>Tutor chat</strong></div><span>Online</span></div>
      <div className="chat-messages">
        {messages.map((message, index) => (
          <div key={index} className={`message ${message.role}`}><div className="message-avatar">{message.role === 'tutor' ? 'Py' : 'A'}</div><p>{message.text}</p></div>
        ))}
        {isTyping && (
          <div className="message tutor typing"><div className="message-avatar">Py</div><p><i /><i /><i /></p></div>
        )}
      </div>
      <div className="quick-prompts">
        <button onClick={() => sendMessage('Explain with a simple example')}>Give an example</button>
        <button onClick={() => sendMessage('Give me a hint')}>Give me a hint</button>
        <button onClick={() => sendMessage('Quiz me')}>Quiz me</button>
      </div>
      <div className="chat-input">
        <input value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={(event) => event.key === 'Enter' && sendMessage()} placeholder="Ask a Python question…" />
        <button aria-label="Send message" onClick={() => sendMessage()}>↑</button>
      </div>
    </section>
  )
}

function PracticeCard({ question, selected, result, onSelect, onSubmit, onNext }) {
  return (
    <section className="practice-card">
      <div className="lesson-kicker"><span>PRACTICE</span><span>{question.topic}</span></div>
      <h2>{question.prompt}</h2>
      <div className="options">
        {question.options.map((option, index) => (
          <button key={option} className={`${selected === index ? 'selected' : ''} ${result && index === question.answer ? 'correct' : ''} ${result === 'incorrect' && selected === index ? 'incorrect' : ''}`} onClick={() => !result && onSelect(index)}>
            <span>{String.fromCharCode(65 + index)}</span>{option}
          </button>
        ))}
      </div>
      {result ? (
        <div className={`feedback ${result}`}>
          <strong>{result === 'correct' ? 'Correct! Nicely done.' : 'Not quite — review the hint.'}</strong>
          <p>{question.explanation}</p>
          <button className="primary-button" onClick={onNext}>Next question <span>→</span></button>
        </div>
      ) : (
        <button className="primary-button" disabled={selected === null} onClick={onSubmit}>Check answer</button>
      )}
    </section>
  )
}

export default App
