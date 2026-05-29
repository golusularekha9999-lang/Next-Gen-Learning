"use client"

import {
  Home,
  BookOpen,
  User,
  Settings
} from "lucide-react"

export default function MobileNav() {
  return (
    <nav className="
      fixed
      bottom-0
      left-0
      right-0
      bg-zinc-950
      border-t
      border-zinc-800
      flex
      justify-around
      py-4
      md:hidden
      z-50
    ">
      <Home className="text-zinc-400" />
      <BookOpen className="text-zinc-400" />
      <User className="text-zinc-400" />
      <Settings className="text-zinc-400" />
    </nav>
  )
}