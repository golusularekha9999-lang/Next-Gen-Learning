"use client"
import { motion } from "framer-motion"
export default function HeroCard(){
    return(
        <motion.section 
        initial={{ opacity: 0, y:30 }}
        animate={{ opacity: 1, y:0}}
        whileHover={{scale: 1.02}}
        transition={{
            type: "spring",
            stiffness: 300,
            damping: 20
        }}
        className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
            <p className="text-zinc-400 text-sm mb-2">
                Welcome back 👋
            </p>
             <h1 className="text-4xl font-bold mb-6">
                Rekha Yadav👋
             </h1>

             <div className="flex items-center gap-2">
                <span className="text-orange-400 text-2xl">
                    🔥
                </span>

                <p className="text-zinc-300">
                    12 Day Learning Streak
                </p>
             </div>
        </motion.section>
    )
}