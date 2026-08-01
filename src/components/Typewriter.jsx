import { useEffect, useState } from 'react'

export default function Typewriter({ words = [], typingSpeed = 90, pause = 1800, className = '' }) {
  const [wordIndex, setWordIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[wordIndex % words.length]
    let timeout

    if (!deleting && text.length < current.length) {
      timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), typingSpeed)
    } else if (!deleting && text.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), typingSpeed / 2)
    } else if (deleting && text.length === 0) {
      timeout = setTimeout(() => {
        setDeleting(false)
        setWordIndex((i) => i + 1)
      }, typingSpeed)
    }
    return () => clearTimeout(timeout)
  }, [text, deleting, wordIndex, words, typingSpeed, pause])

  return (
    <span className={className}>
      {text}
      <span className="border-l-2 border-ember ml-1 animate-pulse" aria-hidden="true">&nbsp;</span>
    </span>
  )
}
