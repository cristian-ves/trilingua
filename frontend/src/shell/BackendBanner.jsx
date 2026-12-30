import { useEffect, useState } from 'react'
import Button from '@mui/material/Button'
import { TriangleAlert } from 'lucide-react'
import { useBackend } from '../api/useBackend'
import { MSG } from '../messages'

// A sleeping server can hold the first request open instead of failing it, so a slow check is announced too.
const SLOW_CHECK_MS = 3000

export function BackendBanner() {
  const { status, recheck } = useBackend()
  const [slow, setSlow] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setSlow(true), SLOW_CHECK_MS)
    return () => clearTimeout(timer)
  }, [])

  if (status === 'up' || (status === 'checking' && !slow)) return null
  return (
    <div className="banner" role="alert">
      <TriangleAlert size={16} />
      <span>{MSG.backendDown}</span>
      <Button size="small" color="inherit" onClick={recheck}>
        Retry
      </Button>
    </div>
  )
}
