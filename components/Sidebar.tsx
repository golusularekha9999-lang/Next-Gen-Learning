"use client"

import {
  Home,
  BookOpen,
  User,
  Settings
} from "lucide-react"

export default function Sidebar() {

  return (
    <nav className="
    w-24
    min-h-screen
    bg-zinc-950
    border-r
    border-zinc-800
    flex
    flex-col
    items-center
    py-8
    gap-8
    ">

      <div className="text-2xl font-bold text-green-400">
        N
      </div>

      <div className="flex flex-col gap-6">

        <Home className="text-zinc-400 hover:text-white cursor-pointer" />

        <BookOpen className="text-zinc-400 hover:text-white cursor-pointer" />

        <User className="text-zinc-400 hover:text-white cursor-pointer" />

        <Settings className="text-zinc-400 hover:text-white cursor-pointer" />

      </div>

    </nav>
  )
}