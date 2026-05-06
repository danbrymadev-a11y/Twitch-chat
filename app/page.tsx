"use client"

import { useState, useEffect } from "react"
import { TwitchChatMessage } from "@/components/twitch-chat-message"

type UserType = "regular" | "mod" | "vip" | "sub" | "follower" | "subscriber"

interface ChatMessage {
  id: number
  username: string
  message: string
  userType: UserType
}

const sampleMessages: ChatMessage[] = [
  {
    id: 1,
    username: "mochilover",
    message: "hello twitch chat! this is an example of a regular user chat message",
    userType: "regular",
  },
  {
    id: 2,
    username: "turboturkeys",
    message: "hello twitch chat! this is an example of a moderator user chat message",
    userType: "mod",
  },
  {
    id: 3,
    username: "cupidiko",
    message: "hello twitch chat! this is an example of a VIP user chat message",
    userType: "vip",
  },
  {
    id: 4,
    username: "pixelbyte",
    message: "hello twitch chat! this is an example of a subscriber user chat message",
    userType: "sub",
  },
  {
    id: 5,
    username: "NUEVO AMIGO!",
    message: "kawaiigamer ahora te sigue",
    userType: "follower",
  },
  {
    id: 6,
    username: "NUEVA SUB!",
    message: "superchat99 se ha suscrito",
    userType: "subscriber",
  },
]

export default function TwitchChatOverlay() {
  const [visibleMessages, setVisibleMessages] = useState<ChatMessage[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    if (currentIndex < sampleMessages.length) {
      const timer = setTimeout(() => {
        setVisibleMessages((prev) => [...prev, sampleMessages[currentIndex]])
        setCurrentIndex((prev) => prev + 1)
      }, 800)
      return () => clearTimeout(timer)
    }
  }, [currentIndex])

  const resetDemo = () => {
    setVisibleMessages([])
    setCurrentIndex(0)
  }

  return (
    <div className="min-h-screen bg-transparent p-8 relative overflow-hidden">

      {/* Chat messages container */}
      <div className="max-w-2xl mx-auto flex flex-col items-start gap-8 relative z-10">
        {visibleMessages.map((msg, index) => (
          <TwitchChatMessage
            key={msg.id}
            username={msg.username}
            message={msg.message}
            userType={msg.userType}
            delay={index * 0.1}
          />
        ))}
      </div>

      {/* Reset button */}
      <button
        onClick={resetDemo}
        className="fixed bottom-8 right-8 bg-pink-400 text-white px-6 py-3 rounded-full hover:bg-pink-500 transition-all shadow-lg"
      >
        Reiniciar Demo
      </button>
    </div>
  )
}
