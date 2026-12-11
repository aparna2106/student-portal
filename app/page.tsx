import StudentCard from "../components/StudentCard";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-zinc-50 px-6 py-16 font-sans dark:bg-black">
      <main className="w-full max-w-3xl space-y-6">
        <header className="space-y-1">
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Student Portal
          </h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Current student enrollment overview
          </p>
        </header>

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <StudentCard
            name="Aarav Sharma"
            course="Full-Stack Web Development"
            status="Enrolled"
          />
          <StudentCard
            name="Maya Patel"
            course="Data Structures & Algorithms"
            status="Pending"
          />
          <StudentCard
            name="Liam Chen"
            course="Database Systems"
            status="Enrolled"
          />
          <StudentCard
            name="Sofia Martinez"
            course="Cloud Computing"
            status="Pending"
          />
        </section>
      </main>
    </div>
  );
}
