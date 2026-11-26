
import { useState, useEffect } from 'react'
import type { Task, Filter } from './types'
import QuoteBox from './QuoteBox'
import './App.css'

/** הקומפוננטה הראשית לניהול משימות */
function App() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [title, setTitle] = useState<string>('')
  const [description, setDescription] = useState<string>('')
  const [filter, setFilter] = useState<Filter>('all')
  const [isLoaded, setIsLoaded] = useState<boolean>(false)

  // טעינת משימות מהזיכרון המקומי
  useEffect(() => {
    try {
      const savedTasks = localStorage.getItem('tasks')

      if (savedTasks) {
        setTasks(JSON.parse(savedTasks) as Task[])
      }
    } catch {
      console.error('Failed to load tasks')
    }

    setIsLoaded(true)
  }, [])

  // שמירת המשימות לאחר כל שינוי
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem('tasks', JSON.stringify(tasks))
      } catch {
        console.error('Failed to save tasks')
      }
    }
  }, [tasks, isLoaded])

  /**
   * יוצרת משימה חדשה עם מזהה ייחודי.
   * בודקת שהכותרת אינה ריקה ומנקה את שדות הקלט.
   * @returns void
   */
  const addTask = (): void => {
    if (title.trim() === '') return

    const newTask: Task = {
      id: crypto.randomUUID(),
      title: title.trim(),
      description: description.trim(),
      completed: false
    }

    setTasks((prevTasks) => [...prevTasks, newTask])
    setTitle('')
    setDescription('')
  }

  /**
   * משנה את מצב ההשלמה של משימה.
   * @param id מזהה המשימה
   * @returns void
   */
  const toggleTask = (id: string): void => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    )
  }

  /**
   * מוחקת משימה לפי המזהה שלה.
   * @param id מזהה המשימה
   * @returns void
   */
  const deleteTask = (id: string): void => {
    setTasks((prevTasks) =>
      prevTasks.filter((task) => task.id !== id)
    )
  }

  /**
   * מסננת את המשימות לפי מצב ההשלמה.
   * @returns מערך המשימות לאחר הסינון
   */
  const getFilteredTasks = (): Task[] => {
    return tasks.filter((task) => {
      if (filter === 'completed') return task.completed
      if (filter === 'incomplete') return !task.completed
      return true
    })
  }

  const filteredTasks = getFilteredTasks()
  const completedCount = tasks.filter(
    (task) => task.completed
  ).length

  const progress = tasks.length === 0
    ? 0
    : Math.round((completedCount / tasks.length) * 100)

  return (
    <main className="app-container" dir="rtl">
      <header className="app-header">
        <span className="subtitle">MY TO DO LIST</span>
        <h1>המשימות שלי</h1>
        <p>כל משימה קטנה היא צעד להצלחה</p>
      </header>

      <QuoteBox />

      <section className="stats-container">
        <div className="stat-card">
          <h3>{tasks.length}</h3>
          <p>סה״כ משימות</p>
        </div>

        <div className="stat-card">
          <h3>{completedCount}</h3>
          <p>משימות שהושלמו</p>
        </div>

        <div className="stat-card">
          <h3>{tasks.length - completedCount}</h3>
          <p>משימות פתוחות</p>
        </div>
      </section>

      <section className="progress-section">
        <div className="progress-title">
          <span>ההתקדמות שלי</span>
          <strong>{progress}%</strong>
        </div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
      </section>

      <section className="add-task-section">
        <h2>הוספת משימה חדשה</h2>

        <input
          type="text"
          placeholder="שם המשימה"
          aria-label="שם המשימה"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="תיאור המשימה (אופציונלי)"
          aria-label="תיאור המשימה"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button
          className="add-button"
          onClick={addTask}
          disabled={!title.trim()}
        >
          + הוספת משימה
        </button>
      </section>

      <section className="tasks-section">
        <h2>רשימת המשימות</h2>

        <div className="filter-buttons">
          <button
            className={filter === 'all' ? 'active' : ''}
            onClick={() => setFilter('all')}
          >
            הכול
          </button>

          <button
            className={filter === 'completed' ? 'active' : ''}
            onClick={() => setFilter('completed')}
          >
            הושלמו
          </button>

          <button
            className={filter === 'incomplete' ? 'active' : ''}
            onClick={() => setFilter('incomplete')}
          >
            לא הושלמו
          </button>
        </div>

        {filteredTasks.length === 0 ? (
          <p className="empty-message">
            אין משימות להצגה
          </p>
        ) : (
          <div className="task-list">
            {filteredTasks.map((task) => (
              <article
                key={task.id}
                className={`task-card ${
                  task.completed ? 'completed' : ''
                }`}
              >
                <div className="task-info">
                  <h3
                    style={{
                      textDecoration: task.completed
                        ? 'line-through'
                        : 'none'
                    }}
                  >
                    {task.title}
                  </h3>

                  <p>{task.description}</p>
                </div>

                <div className="task-actions">
                  <button
                    className="complete-button"
                    onClick={() => toggleTask(task.id)}
                  >
                    {task.completed
                      ? 'ביטול השלמה'
                      : '✓ השלמה'}
                  </button>

                  <button
                    className="delete-button"
                    onClick={() => deleteTask(task.id)}
                  >
                    מחיקה
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <footer>
        React | TypeScript | Vite
      </footer>
    </main>
  )
}

export default App