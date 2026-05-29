import Sidebar from "@/components/Sidebar"
import HeroCard from "@/components/HeroCard"
import ActivityCard from "@/components/ActivityCard"
import CourseCard from "@/components/CourseCard"

const courses = [
  {
    id: 1,
    title: "Advanced React Patterns",
    progress: 75,
    icon_name: "code",
  },
  {
    id: 2,
    title: "Database Design",
    progress: 60,
    icon_name: "database",
  },
  {
    id: 3,
    title: "UI/UX Design",
    progress: 90,
    icon_name: "design",
  },
  {
    id: 4,
    title: "Full Stack Web Dev",
    progress: 45,
    icon_name: "web",
  },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <section className="flex-1 p-6">

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

          {/* Hero */}
          <div className="md:col-span-2">
            <HeroCard />
          </div>

          {/* Activity */}
          <ActivityCard />

          {/* Courses */}
          {courses.map((course) => (
            <CourseCard
              key={course.id}
              title={course.title}
              progress={course.progress}
              icon_name={course.icon_name}
            />
          ))}

        </div>

      </section>

    </main>
  )
}