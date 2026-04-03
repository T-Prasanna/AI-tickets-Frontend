import { useEffect, useRef, useCallback } from 'react'

const WS_URL = import.meta.env.VITE_WS_URL || 'ws://localhost:8000/ws'

export function useWebSocket(onMessage) {
  const ws = useRef(null)
  const connect = useCallback(() => {
    ws.current = new WebSocket(WS_URL)
    ws.current.onmessage = (e) => onMessage(JSON.parse(e.data))
    ws.current.onclose = () => setTimeout(connect, 3000)
  }, [onMessage])

  useEffect(() => {
    connect()
    return () => ws.current?.close()
  }, [connect])
}
