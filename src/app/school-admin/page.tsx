import Image from "next/image";
import Link from "next/link";

const schools = [
  { id: "bokakhat", name: "Bokakhat Jatiya Bidyalaya", logo: "/images/SCHOOLS/s1l.png" },
  { id: "brahmaputra", name: "Brahmaputra Jatiya Bidyalaya", logo: "/images/SCHOOLS/s2l.png" },
  { id: "mohuramukh", name: "Mohuramukh Jatiya Bidyalaya", logo: "/images/SCHOOLS/s3l.jpg" },
];

export default function SchoolAdminSelectionPage() {
  return (
    <main className="min-h-screen p-4 sm:p-7 lg:p-8">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-medium text-slate-500">Prayas Adyayan Chakra</p>
        <h1 className="mt-1 text-2xl font-bold text-slate-950">School Portal</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
          Select a school to preview its dedicated management workspace. School access assignment and sign-in are not configured in this project yet.
        </p>
        <div className="mt-6 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
          Preview only: no student, finance, or examination records are loaded. Database authentication and school-level access policies must be connected before using real school data.
        </div>
        <section className="mt-6 grid gap-4 md:grid-cols-3">
          {schools.map((school) => (
            <article key={school.id} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <div className="relative grid h-52 place-items-center bg-slate-50 p-6">
                <Image src={school.logo} alt={`${school.name} logo`} width={220} height={180} className="pointer-events-none h-full w-full object-contain" />
              </div>
              <div className="border-t border-slate-100 p-4">
                <h2 className="font-bold text-slate-900">{school.name}</h2>
                <Link href={`/school-admin/${school.id}/dashboard`} className="mt-4 inline-flex h-10 items-center rounded-lg bg-[#166534] px-4 text-sm font-bold text-white hover:bg-[#14532d]">
                  Open school workspace
                </Link>
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
