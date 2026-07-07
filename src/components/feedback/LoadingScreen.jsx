import { useState, useEffect } from 'react'

export default function LoadingScreen({ label = 'Loading…' }) {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const id = setInterval(() => {
      setProgress((p) => (p >= 95 ? 95 : p + Math.max(2, Math.floor((100 - p) * 0.12))))
    }, 80)
    return () => clearInterval(id)
  }, [])
  return (
    <div className="fixed inset-0 z-[60] grid place-items-center bg-jungle-950">
      <div className="flex flex-col items-center gap-6">
        <div className="relative h-20 w-20">
          <div className="absolute inset-0 rounded-full border-2 border-jungle-800" />
          <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-jungle-400 animate-spin" />
          <div className="absolute inset-2 grid place-items-center font-display text-jungle-300 text-xs">
            JP
          </div>
        </div>
        <div className="w-64">
          <div className="h-1 rounded-full bg-jungle-900 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-jungle-500 to-jungle-300 transition-all duration-200"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-3 text-center text-xs font-mono text-jungle-300/80 tracking-widest uppercase">
            {label}
          </p>
        </div>
      </div>
    </div>
  )
}
