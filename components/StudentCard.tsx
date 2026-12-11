type StudentStatus = "Enrolled" | "Pending";

interface StudentCardProps {
  name: string;
  course: string;
  status: StudentStatus;
}

const statusStyles: Record<StudentStatus, string> = {
  Enrolled: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300",
  Pending: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
};

export default function StudentCard({
  name,
  course,
  status,
}: StudentCardProps) {
  return (
    <article className="flex items-center justify-between rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div>
        <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
          {name}
        </h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">{course}</p>
      </div>
      <span
        className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[status]}`}
      >
        {status}
      </span>
    </article>
  );
}
