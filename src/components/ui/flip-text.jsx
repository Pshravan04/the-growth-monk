import React, { useEffect, useMemo, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

/**
 * 3D character-by-character FlipText animation triggered on scroll into view.
 */
export function FlipText({
  className,
  children,
  duration = 1.1,
  delay = 0,
  loop = false,
  separator = ' ',
  together = false,
  as: Component = 'span',
}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true)
          if (!loop) io.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [loop])

  const text = String(children ?? '')
  const words = useMemo(() => text.split(separator), [text, separator])
  const totalChars = Math.max(1, text.length)

  const getCharIndex = (wordIndex, charIndex) => {
    let index = 0
    for (let i = 0; i < wordIndex; i++) {
      index += words[i].length + (separator === ' ' ? 1 : separator.length)
    }
    return index + charIndex
  }

  return (
    <Component
      ref={ref}
      className={cn(
        'flip-text-wrapper inline-block',
        inView && 'is-inview',
        className
      )}
      style={{ perspective: '1000px' }}
    >
      {words.map((word, wordIndex) => {
        const chars = word.split('')

        return (
          <span
            key={wordIndex}
            className="word inline-block whitespace-nowrap"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {chars.map((char, charIndex) => {
              const currentGlobalIndex = getCharIndex(wordIndex, charIndex)

              let calculatedDelay = delay
              if (!together) {
                const normalizedIndex = currentGlobalIndex / totalChars
                const sineValue = Math.sin(normalizedIndex * (Math.PI / 2))
                calculatedDelay = sineValue * (duration * 0.32) + delay
              }

              return (
                <span
                  key={charIndex}
                  className="flip-char inline-block relative"
                  data-char={char}
                  style={{
                    '--flip-duration': `${duration}s`,
                    '--flip-delay': `${calculatedDelay}s`,
                    '--flip-iteration': loop ? 'infinite' : '1',
                    transformStyle: 'preserve-3d',
                  }}
                >
                  {char}
                </span>
              )
            })}
            {separator === ' ' && wordIndex < words.length - 1 && (
              <span className="whitespace inline-block">&nbsp;</span>
            )}
            {separator !== ' ' && wordIndex < words.length - 1 && (
              <span className="separator inline-block">{separator}</span>
            )}
          </span>
        )
      })}
    </Component>
  )
}

export default FlipText
