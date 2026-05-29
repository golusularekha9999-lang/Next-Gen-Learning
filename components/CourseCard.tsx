"use client"

import { motion } from "framer-motion"

import {
  Code2,
  Database,
  Palette,
  Globe
} from "lucide-react"

interface CourseCardProps {
  title: string
  progress: number
  icon_name: string
}

const icons = {
  code: Code2,
  database: Database,
  design: Palette,
  web: Globe
}

export default function CourseCard({
  title,
  progress,
  icon_name
}: CourseCardProps) {

  const Icon =
    icons[icon_name as keyof typeof icons]

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20
      }}
      className="
      bg-zinc-900
      border
      border-zinc-800
      rounded-3xl
      p-6
      hover:border-green-500/40
      transition-all
      duration-300
      "
    >

      <div className="mb-4">
        {Icon && (
          <Icon className="text-green-400 w-8 h-8" />
        )}
      </div>

      <h2 className="text-xl font-semibold mb-4">
        {title}
      </h2>

      <div
        className="
        w-full
        h-3
        bg-zinc-800
        rounded-full
        overflow-hidden
        "
      >

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{
            duration: 1.2
          }}
          className="
          h-full
          bg-green-500
          rounded-full
          "
        />

      </div>

      <p className="text-zinc-400 mt-3">
        {progress}% Complete
      </p>

    </motion.article>
  )
}