import { useState, useEffect, useCallback } from 'react'
import clsx from 'clsx'
import Icon from './Icons'

export default function ImageSlider({ images = [], interval = 3000, className }) {
  const [index, setIndex] = useState(0)
  const count = images.length

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % count)
  }, [count])

  const prev = useCallback(() => {
    setIndex((i) => (i - 1 + count) % count)
  }, [count])

  useEffect(() => {
    if (count <= 1) return undefined
    const timer = setInterval(next, interval)
    return () => clearInterval(timer)
  }, [count, interval, next])

  if (!count) return null

  return (
    <div className={clsx('relative overflow-hidden rounded-2xl bg-slate-900 shadow-card', className)}>
      <div className="relative aspect-[16/9] sm:aspect-[2/1] max-h-56 sm:max-h-72">
        {images.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={`Слайд ${i + 1}`}
            className={clsx(
              'absolute inset-0 h-full w-full object-cover transition-opacity duration-500',
              i === index ? 'opacity-100' : 'opacity-0 pointer-events-none'
            )}
          />
        ))}
      </div>

      {count > 1 && (
        <>
          <button
            type="button"
            onClick={prev}
            className="absolute left-2 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow-md hover:bg-white hover:scale-105 transition-transform"
            aria-label="Предыдущий слайд"
          >
            <Icon name="chevronLeft" className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={next}
            className="absolute right-2 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow-md hover:bg-white hover:scale-105 transition-transform"
            aria-label="Следующий слайд"
          >
            <Icon name="chevronRight" className="w-5 h-5" />
          </button>

          <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                className={clsx(
                  'h-2 rounded-full transition-all duration-300',
                  i === index ? 'w-6 bg-white' : 'w-2 bg-white/50 hover:bg-white/80'
                )}
                aria-label={`Слайд ${i + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
