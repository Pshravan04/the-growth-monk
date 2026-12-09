import React, { useEffect, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import { SFX_CHANGED_EVENT, isSfxEnabled, toggleSfx } from '@/utils/soundEngine'

export function SoundToggle({ light = false }) {
  const [on, setOn] = useState(() => isSfxEnabled())

  useEffect(() => {
    const sync = (e) => setOn(Boolean(e.detail))
    window.addEventListener(SFX_CHANGED_EVENT, sync)
    return () => window.removeEventListener(SFX_CHANGED_EVENT, sync)
  }, [])

  return (
    <button
      type="button"
      onClick={() => setOn(toggleSfx())}
      aria-label={on ? 'Mute sound effects' : 'Enable sound effects'}
      title={on ? 'Sound Effects: ON' : 'Sound Effects: OFF'}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.38rem',
        borderRadius: '9999px',
        padding: light ? '0.38rem 0.78rem' : '0.45rem 0.85rem',
        fontSize: '0.72rem',
        fontWeight: 600,
        letterSpacing: '0.06em',
        textTransform: 'uppercase',
        cursor: 'pointer',
        border: light ? '1px solid rgba(0,0,0,0.14)' : '1px solid rgba(255,255,255,0.18)',
        background: light ? '#F9F9F9' : 'rgba(20,20,20,0.75)',
        color: light ? '#111111' : '#F9F9F9',
        transition: 'border-color 0.2s ease, background-color 0.2s ease',
      }}
    >
      {on ? (
        <Volume2 className="w-3.5 h-3.5 text-[#E85002]" />
      ) : (
        <VolumeX className="w-3.5 h-3.5" style={{ opacity: 0.55 }} />
      )}
      <span>{on ? 'SFX' : 'MUTED'}</span>
    </button>
  )
}
