
import { createContext, useContext, useEffect, useState } from 'react'
import socket from '../services/socket'

const RealtimeContext = createContext()

export const RealtimeProvider = ({ children }) => {
  const [connected, setConnected] = useState(socket.connected)
  const [notifications, setNotifications] = useState([])

  useEffect(() => {
    const handleConnect = () => setConnected(true)
    const handleDisconnect = () => setConnected(false)

    const addNotification = (message) => {
      setNotifications((previous) => [
        {
          id: Date.now() + Math.random(),
          message,
          time: new Date().toLocaleTimeString(),
        },
        ...previous,
      ].slice(0, 20))
    }

    socket.on('connect', handleConnect)
    socket.on('disconnect', handleDisconnect)

    socket.on('patient-added', () => addNotification('A new patient was added.'))
    socket.on('patient-updated', () => addNotification('Patient details were updated.'))
    socket.on('patient-deleted', () => addNotification('A patient was removed.'))

    socket.on('doctor-added', () => addNotification('A new doctor was added.'))
    socket.on('doctor-updated', () => addNotification('Doctor details were updated.'))
    socket.on('doctor-deleted', () => addNotification('A doctor was removed.'))

    socket.on('appointment-added', () => addNotification('A new appointment was created.'))
    socket.on('appointment-updated', () => addNotification('An appointment was updated.'))
    socket.on('appointment-deleted', () => addNotification('An appointment was removed.'))

    return () => {
      socket.off('connect', handleConnect)
      socket.off('disconnect', handleDisconnect)

      socket.off('patient-added')
      socket.off('patient-updated')
      socket.off('patient-deleted')

      socket.off('doctor-added')
      socket.off('doctor-updated')
      socket.off('doctor-deleted')

      socket.off('appointment-added')
      socket.off('appointment-updated')
      socket.off('appointment-deleted')
    }
  }, [])

  return (
    <RealtimeContext.Provider value={{ connected, notifications }}>
      {children}
    </RealtimeContext.Provider>
  )
}

export const useRealtime = () => useContext(RealtimeContext)
