interface User {
  name: string
  email: string
  image: string
  id: string
}

interface Chat {
  id: string
  messages: Message[]
}

interface Message {
  id: string
  senderId: string
  receiverId: string
  text: string
  timestamp: number
}
interface GroupMessage {
  id: string
  senderId: string
  infoMsg?: boolean
  text: string
  timestamp: number
}

interface FriendRequest {
  id: string
  senderId: string
  receiverId: string
}
