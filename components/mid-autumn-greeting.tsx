"use client"

import { useEffect, useState } from "react"
import { Moon, Sparkles, Star } from "lucide-react"

export default function MidAutumnGreeting() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 overflow-hidden relative">
      {/* Animated stars background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {mounted &&
          [...Array(20)].map((_, i) => (
            <Star
              key={i}
              className="absolute text-amber-400 animate-sparkle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                width: `${12 + Math.random() * 12}px`,
                height: `${12 + Math.random() * 12}px`,
              }}
            />
          ))}
      </div>

      {/* Moon decoration */}
      <div className="absolute top-10 right-10 md:top-20 md:right-20">
        <div className="relative">
          <Moon className="w-24 h-24 md:w-32 md:h-32 text-amber-300 animate-pulse-glow" fill="currentColor" />
          <Sparkles
            className="absolute -top-2 -right-2 w-8 h-8 text-yellow-400 animate-spin"
            style={{ animationDuration: "3s" }}
          />
        </div>
      </div>

      <main className="container mx-auto px-4 py-12 md:py-20 relative z-10">
        {/* Main greeting section */}
        <div className="text-center ">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary animate-fade-in text-balance">
            Chúc Mừng Trung Thu
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-4">🏮 Tết Trung Thu An Khang Thịnh Vượng 🏮</p>
          <div className="mt-16 text-center max-w-2xl mx-auto">
            <p className="text-lg md:text-xl text-foreground leading-relaxed text-pretty">
              Chúc bạn một mùa Trung Thu tràn ngập niềm vui, hạnh phúc bên gia đình và người thân yêu. Nguyện trăng rằm
              soi sáng con đường thành công và may mắn đến với bạn! 🌕✨
            </p>
          </div>
        </div>

        {/* Lion dance and hearts section */}
        <div className="flex flex-col items-center justify-center gap-2 mb-16">
          {/* Lion dance */}


          {/* Hearts with name */}
          <div className="flex flex-col gap-8">
            <HeartWithText text="Đăng Quỳnh" delay={0.3} />
          </div>
          <div className="animate-float  absolute top-190 md:-bottom-16">
            <LionDance />
          </div>
        </div>

        {/* Decorative lanterns */}
        <div className="absolute bottom-[170px] right-[530px]">
          <Lantern color="bg-red-500" delay={0} />
        </div>
        <div className="absolute top-[400px] right-[470px]">
          <Lantern color="bg-yellow-500" delay={0} />
        </div>
        <div className="absolute top-[400px] left-[520px]">
          <Lantern color="bg-green-500" delay={0} />
        </div>
        <div className="absolute top-[700px] left-[570px]">
          <Lantern color="bg-blue-500" delay={3.2} />
        </div>

        {/* Greeting message */}

      </main>
    </div>
  )
}

function LionDance() {
  return (
    <div className="relative w-64 h-64 md:w-80 md:h-80">
      <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-2xl">
        {/* Lion body */}
        <ellipse cx="100" cy="120" rx="60" ry="50" fill="#FF6B6B" />
        <ellipse cx="100" cy="120" rx="50" ry="40" fill="#FF8787" />

        {/* Lion head */}
        <circle cx="100" cy="80" r="45" fill="#FFD93D" />
        <circle cx="100" cy="80" r="38" fill="#FFF566" />

        {/* Eyes */}
        <circle cx="85" cy="75" r="8" fill="#2C3E50" />
        <circle cx="115" cy="75" r="8" fill="#2C3E50" />
        <circle cx="87" cy="73" r="3" fill="white" />
        <circle cx="117" cy="73" r="3" fill="white" />

        {/* Nose */}
        <ellipse cx="100" cy="90" rx="6" ry="8" fill="#FF6B6B" />

        {/* Mouth */}
        <path d="M 85 95 Q 100 105 115 95" stroke="#2C3E50" strokeWidth="3" fill="none" strokeLinecap="round" />

        {/* Decorative fur */}
        <circle cx="70" cy="60" r="12" fill="#FF6B6B" />
        <circle cx="130" cy="60" r="12" fill="#FF6B6B" />
        <circle cx="60" cy="80" r="10" fill="#FFD93D" />
        <circle cx="140" cy="80" r="10" fill="#FFD93D" />

        {/* Horn/decoration on top */}
        <rect x="95" y="35" width="10" height="15" fill="#FF6B6B" rx="2" />
        <circle cx="100" cy="30" r="8" fill="#FFD93D" />

        {/* Legs */}
        <rect x="70" y="150" width="15" height="35" fill="#FF6B6B" rx="7" />
        <rect x="115" y="150" width="15" height="35" fill="#FF6B6B" rx="7" />

        {/* Tail */}
        <path d="M 40 130 Q 30 120 35 105" stroke="#FF6B6B" strokeWidth="12" fill="none" strokeLinecap="round" />
        <circle cx="35" cy="105" r="8" fill="#FFD93D" />
      </svg>
    </div>
  )
}

function HeartWithText({ text, delay }: { text: string; delay: number }) {
  return (
    <div className="relative animate-pulse-glow" style={{ animationDelay: `${delay}s` }}>
      <svg viewBox="0 0 200 180" className="w-[500px] h-[500px] drop-shadow-xl">
        {/* Heart shape */}
        <path
          d="M100,160 C100,160 30,110 30,70 C30,45 45,30 65,30 C80,30 90,40 100,55 C110,40 120,30 135,30 C155,30 170,45 170,70 C170,110 100,160 100,160 Z"
          fill="#FF6B6B"
          stroke="#FF4757"
          strokeWidth="3"
        />
        {/* Inner glow */}
        <path
          d="M100,150 C100,150 40,105 40,70 C40,50 52,38 68,38 C80,38 90,45 100,58 C110,45 120,38 132,38 C148,38 160,50 160,70 C160,105 100,150 100,150 Z"
          fill="#FF8787"
          opacity="0.7"
        />
        {/* Text */}
        <text
          x="100"
          y="95"
          textAnchor="middle"
          fontSize="16"
          fontWeight="bold"
          fill="white"
          fontFamily="Arial, sans-serif"
        >
          {text}
        </text>
      </svg>
    </div>
  )
}

function Lantern({ color, delay }: { color: string; delay: number }) {
  return (
    <div className="animate-float" style={{ animationDelay: `${delay}s` }}>
      <div className="relative">
        {/* Lantern top */}
        <div className="w-12 h-3 bg-amber-700 rounded-t-lg mx-auto" />

        {/* Lantern body */}
        <div className={`w-16 h-20 ${color} rounded-lg relative overflow-hidden shadow-lg`}>
          {/* Decorative lines */}
          <div className="absolute top-1/4 left-0 right-0 h-0.5 bg-white/30" />
          <div className="absolute top-2/4 left-0 right-0 h-0.5 bg-white/30" />
          <div className="absolute top-3/4 left-0 right-0 h-0.5 bg-white/30" />
        </div>

        {/* Lantern bottom */}
        <div className="w-12 h-3 bg-amber-700 rounded-b-lg mx-auto" />

        {/* Tassel */}
        <div className="w-1 h-6 bg-amber-700 mx-auto" />
        <div className="w-4 h-4 bg-amber-600 rounded-full mx-auto" />
      </div>
    </div>
  )
}
