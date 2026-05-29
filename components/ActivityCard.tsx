"use client"

import { motion } from "framer-motion"

export default function ActivityCard() {

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20
      }}
      className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6"
     
    >

      <h2 className="text-xl font-semibold mb-6">
        Activity
      </h2>

      <div className="flex items-end gap-3 h-40">

        <div className="bg-green-500 w-6 h-20 rounded-xl"></div>
        <div className="bg-green-500 w-6 h-32 rounded-xl"></div>
        <div className="bg-green-500 w-6 h-16 rounded-xl"></div>
        <div className="bg-green-500 w-6 h-36 rounded-xl"></div>
        <div className="bg-green-500 w-6 h-24 rounded-xl"></div>

      </div>

    </motion.section>
  )
}