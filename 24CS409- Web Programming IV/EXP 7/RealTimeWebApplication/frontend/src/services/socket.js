
import { io } from 'socket.io-client'

const socket = io('http://localhost:5003', {
  autoConnect: true,
  transports: ['websocket'],
})

export default socket
