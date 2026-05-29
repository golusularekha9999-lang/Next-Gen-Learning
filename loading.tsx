export default function Loading() {
  return (
    <main className="min-h-screen bg-black p-6">
      <div className="animate-pulse grid grid-cols-1 lg:grid-cols-3 gap-6">

        <div className="bg-zinc-900 h-52 rounded-3xl lg:col-span-2" />

        <div className="bg-zinc-900 h-52 rounded-3xl" />

        <div className="bg-zinc-900 h-60 rounded-3xl" />
        <div className="bg-zinc-900 h-60 rounded-3xl" />
        <div className="bg-zinc-900 h-60 rounded-3xl" />

      </div>
     

    </main>
  )
}