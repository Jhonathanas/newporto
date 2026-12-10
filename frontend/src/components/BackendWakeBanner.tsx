import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Loader2 } from 'lucide-react'
import { BACKEND_AWAKE_EVENT, BACKEND_WAKING_EVENT } from '../lib/api'

export function BackendWakeBanner() {
  const { t } = useTranslation()
  const [waking, setWaking] = useState(false)

  useEffect(() => {
    const handleWaking = () => setWaking(true)
    const handleAwake = () => setWaking(false)

    window.addEventListener(BACKEND_WAKING_EVENT, handleWaking)
    window.addEventListener(BACKEND_AWAKE_EVENT, handleAwake)

    return () => {
      window.removeEventListener(BACKEND_WAKING_EVENT, handleWaking)
      window.removeEventListener(BACKEND_AWAKE_EVENT, handleAwake)
    }
  }, [])

  if (!waking) return null

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-4"
    >
      <div className="pointer-events-auto flex max-w-md items-start gap-3 rounded-xl border border-border bg-card px-4 py-3 text-card-foreground shadow-lg">
        <Loader2 size={16} className="mt-0.5 shrink-0 animate-spin text-primary" />
        <div>
          <p className="text-sm font-medium">{t('common.serverWaking')}</p>
          <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
            {t('common.serverWakingNote')}
          </p>
        </div>
      </div>
    </div>
  )
}
