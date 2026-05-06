"use client"

import { cn } from "@/lib/utils"

type UserType = "regular" | "mod" | "vip" | "sub" | "follower" | "subscriber"

interface TwitchChatMessageProps {
  username: string
  message: string
  userType: UserType
  delay?: number
}

// Colores celeste ordenados por importancia del rol (mas oscuro = mas importante)
const userTypeConfig = {
  regular: {
    badgeColor: "bg-sky-300",
    accentColor: "#7dd3fc", // sky-300
    lightColor: "#e0f2fe", // sky-100
    tagColor: "bg-sky-200 text-sky-700",
    tagText: "",
    icon: null,
  },
  mod: {
    badgeColor: "bg-cyan-600",
    accentColor: "#0891b2", // cyan-600
    lightColor: "#cffafe", // cyan-100
    tagColor: "bg-cyan-700 text-white",
    tagText: "mod",
    icon: (
      <svg className="w-4 h-4 text-cyan-700" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
      </svg>
    ),
  },
  vip: {
    badgeColor: "bg-teal-500",
    accentColor: "#14b8a6", // teal-500
    lightColor: "#ccfbf1", // teal-100
    tagColor: "bg-teal-500 text-white",
    tagText: "vip",
    icon: null,
  },
  sub: {
    badgeColor: "bg-sky-400",
    accentColor: "#38bdf8", // sky-400
    lightColor: "#e0f2fe", // sky-100
    tagColor: "bg-sky-400 text-white",
    tagText: "sub",
    icon: (
      <svg className="w-4 h-4 text-sky-600" viewBox="0 0 24 24" fill="currentColor">
        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
      </svg>
    ),
  },
  follower: {
    badgeColor: "bg-sky-200",
    accentColor: "#bae6fd", // sky-200
    lightColor: "#f0f9ff", // sky-50
    tagColor: "bg-sky-300 text-sky-800",
    tagText: "follow",
    icon: (
      <svg className="w-4 h-4 text-sky-500" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
      </svg>
    ),
  },
  subscriber: {
    badgeColor: "bg-blue-500",
    accentColor: "#3b82f6", // blue-500
    lightColor: "#dbeafe", // blue-100
    tagColor: "bg-blue-500 text-white",
    tagText: "sub",
    icon: (
      <svg className="w-4 h-4 text-blue-600" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
      </svg>
    ),
  },
}

export function TwitchChatMessage({ username, message, userType, delay = 0 }: TwitchChatMessageProps) {
  const config = userTypeConfig[userType]

  return (
    <div
      className="animate-slide-in-left opacity-0 inline-block"
      style={{
        animationDelay: `${delay}s`,
        animationFillMode: "forwards",
      }}
    >
      <div className="relative inline-block">
        {/* Username badge */}
        <div className="absolute -top-3 left-4 z-20">
          <div
            className={cn(
              "px-5 py-2 rounded-full text-white font-bold text-sm shadow-lg tracking-wide",
              config.badgeColor
            )}
          >
            {username}
          </div>
        </div>

        {/* Background container - same color as username badge */}
        <div 
          className={cn(
            "absolute inset-0 rounded-[36px] opacity-20",
            config.badgeColor
          )}
          style={{ transform: "translate(4px, 4px)" }}
        />

        {/* Message container */}
        <div className="relative bg-white rounded-[36px] pt-7 pb-5 px-6 shadow-xl overflow-hidden">
          {/* Decorative curved line */}
          <div 
            className="absolute top-3 right-10 w-12 h-6 border-2 border-dashed rounded-full border-b-0 opacity-30"
            style={{ borderColor: config.accentColor }}
          />
          
          {/* Small decorative heart */}
          <div 
            className="absolute top-2 right-3 opacity-40"
            style={{ color: config.accentColor }}
          >
            <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
          
          {/* Badge icon for mod/sub */}
          {config.icon && (
            <div 
              className="absolute top-4 right-5 w-7 h-9 rounded-b-[14px] flex items-center justify-center shadow-sm opacity-80"
              style={{ backgroundColor: config.lightColor }}
            >
              {config.icon}
            </div>
          )}

          {/* Message text */}
          <p className={cn(
            "text-gray-600 text-[15px] leading-relaxed font-medium tracking-wide",
            config.icon && "pr-10",
            config.tagText && "pb-5"
          )}>{message}</p>

          {/* User type tag */}
          {config.tagText && (
            <div
              className={cn(
                "absolute bottom-3 right-4 px-4 py-1.5 rounded-full text-[11px] font-bold shadow-md",
                config.tagColor
              )}
            >
              {config.tagText}
            </div>
          )}

          {/* Bottom decorative bar - same color as badge */}
          <div 
            className="absolute bottom-0 left-0 right-0 h-[5px] rounded-b-[36px] opacity-60"
            style={{ backgroundColor: config.accentColor }}
          />
          
          {/* Corner sparkle decoration */}
          <div 
            className="absolute bottom-3 left-4 opacity-40"
            style={{ color: config.accentColor }}
          >
            <svg className="w-2.5 h-2.5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L13.09 8.26L19 6L14.74 10.91L21 12L14.74 13.09L19 18L13.09 15.74L12 22L10.91 15.74L5 18L9.26 13.09L3 12L9.26 10.91L5 6L10.91 8.26L12 2Z" />
            </svg>
          </div>
        </div>

        {/* External decorative sparkles */}
        <div 
          className="absolute -right-3 top-1/2 text-xs animate-pulse opacity-70"
          style={{ color: config.accentColor }}
        >
          <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L13.09 8.26L19 6L14.74 10.91L21 12L14.74 13.09L19 18L13.09 15.74L12 22L10.91 15.74L5 18L9.26 13.09L3 12L9.26 10.91L5 6L10.91 8.26L12 2Z" />
          </svg>
        </div>
        <div 
          className="absolute -right-5 top-1/4 text-sm animate-pulse opacity-50" 
          style={{ color: config.accentColor, animationDelay: '0.5s' }}
        >
          <svg className="w-2 h-2" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L13.09 8.26L19 6L14.74 10.91L21 12L14.74 13.09L19 18L13.09 15.74L12 22L10.91 15.74L5 18L9.26 13.09L3 12L9.26 10.91L5 6L10.91 8.26L12 2Z" />
          </svg>
        </div>
      </div>
    </div>
  )
}
