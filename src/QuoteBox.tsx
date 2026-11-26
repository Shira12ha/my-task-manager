
import { useState, useEffect } from 'react'
import type { Quote, QuoteApiResponse } from './types'

/** קומפוננטה להצגת ציטוטי השראה מהשרת */
function QuoteBox() {
  const [quote, setQuote] = useState<Quote | null>(null)
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string>('')

  /**
   * מקבלת ציטוט אקראי מהשרת באמצעות fetch.
   * מטפלת בשגיאות ומעדכנת את מצב הטעינה.
   * @returns Promise<void>
   */
  const fetchQuote = async (): Promise<void> => {
    setLoading(true)
    setError('')

    try {
      const response = await fetch(
        'https://api.quotable.kurokeita.dev/api/quotes/random'
      )

      if (!response.ok) {
        throw new Error('Failed to fetch quote')
      }

      const data: QuoteApiResponse = await response.json()

      setQuote({
        content: data.quote.content,
        author: data.quote.author.name
      })
    } catch {
      setQuote(null)
      setError('לא ניתן לטעון ציטוט כרגע. נסו שוב.')
    } finally {
      setLoading(false)
    }
  }

  // טעינת ציטוט בעת פתיחת האפליקציה
  useEffect(() => {
    fetchQuote()
  }, [])

  return (
    <section className="quote-box">
      <h2>השראה יומית</h2>

      {loading && <p>טוען ציטוט...</p>}

      {error && <p className="error">{error}</p>}

      {quote && !loading && (
        <div className="quote-content" dir="ltr">
          <p>"{quote.content}"</p>
          <span>— {quote.author}</span>
        </div>
      )}

      <button
        className="quote-button"
        onClick={fetchQuote}
        disabled={loading}
      >
        ציטוט חדש
      </button>
    </section>
  )
}

export default QuoteBox