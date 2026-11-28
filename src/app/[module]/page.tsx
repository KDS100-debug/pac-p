import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";
import Image from "next/image";
import { SchoolsContent } from "@/components/schools-content";

export const instant = false;

const moduleNames: Record<string, string> = {
  schools: "Schools", students: "Students", admissions: "Admissions",
  payments: "Fees & Payments", examinations: "Examinations", academies: "Cultural Academy",
  publications: "Publications", "book-rally": "Book Rally", "amar-pathar": "Amar Pathar",
  reports: "Reports", settings: "Settings", staff: "Staff Directory",
};

const academyProfiles = [
  { name: "Chitrakala", description: "Visual arts and creative expression", logo: "/images/Chitrakala/chitrakala-logo.jpeg", background: "/images/Chitrakala/chitrakala-bg.jpg" },
  { name: "Computer Academy", description: "Computer learning and digital skills", logo: "/images/COMPUTER/COMPUTERLOGO.jpg" },
  { name: "Kabya Kanan", description: "Literature and poetry", logo: "/images/KABYA%20KANAN/KABYAKANAN.jpg" },
  { name: "Sangeet", description: "Music and cultural learning", logo: "/images/SANGEET/SANGEETKALA.webp" },
];

const staffPhotos = [
  "Ajanta_Rajkhowa.jpg", "Amar_kakoty.jpg", "biju.jpeg", "BINOD SARMA.jpeg",
  "Dilip phukan.jpg", "GYANABI SAIKIA.jpeg", "INDESHWAR BARUA.jpeg",
  "INJU AHMED.jpeg", "Nijora_borthakur.jpg", "prayasbookrally.jpeg", "Soneswar_Narah.jpg",
];

function AcademiesContent() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {academyProfiles.map((academy) => (
        <article key={academy.name} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="relative grid h-48 place-items-center overflow-hidden bg-slate-50 p-6">
            {academy.background && <Image src={academy.background} alt="" fill sizes="(max-width: 640px) 100vw, 50vw" className="object-cover" />}
            {academy.background && <div className="absolute inset-0 bg-white/35" />}
            <Image src={academy.logo} alt={`${academy.name} logo`} width={200} height={150} className="relative z-10 h-full w-full object-contain" />
          </div>
          <div className="p-4"><h2 className="font-bold text-slate-900">{academy.name}</h2><p className="mt-1 text-sm text-slate-500">{academy.description}</p></div>
        </article>
      ))}
    </div>
  );
}

function BookRallyContent() {
  return (
    <div className="space-y-5">
      <div className="grid gap-4 md:grid-cols-2">
        {[
          ["/images/Prayas/PRAYAS%20BOOK%20RALLY.jpeg", "Prayas Book Rally"],
          ["/images/Prayas/PRAYAS%20BOOK%20RALLY%202.jpeg", "Prayas Book Rally community"],
        ].map(([src, alt]) => (
          <div key={src} className="relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-100">
            <Image src={src} alt={alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-contain" />
          </div>
        ))}
      </div>
      <p className="text-sm leading-6 text-slate-500">Promotional images shown here represent the Book Rally. Product cover images belong to the bookstore catalogue and are not substituted with promotional photography.</p>
    </div>
  );
}

function AmarPatharContent() {
  return (
    <article className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="relative mx-auto aspect-square w-full max-w-[420px]">
        <Image src="/images/AAMAR%20POTHAR/AAMARPOTHAR.jpeg" alt="Amar Pathar cooperative logo" fill sizes="(max-width: 640px) 100vw, 420px" className="object-contain p-6" />
      </div>
      <div className="border-t border-slate-100 p-5"><h2 className="font-bold text-slate-900">Amar Pathar</h2><p className="mt-1 text-sm text-slate-500">Farmer accounting and cooperative management</p></div>
    </article>
  );
}

function StaffContent() {
  return (
    <div>
      <p className="mb-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">Photographs are displayed without assigning names because staff identity mappings have not been verified against staff records.</p>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {staffPhotos.map((photo, index) => (
          <article key={photo} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div className="relative aspect-square bg-slate-100">
              <Image src={`/images/staf/${encodeURIComponent(photo)}`} alt={`Staff photograph ${index + 1}; identity not verified`} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" className="object-cover" />
            </div>
            <p className="p-3 text-sm font-medium text-slate-700">Staff profile</p>
          </article>
        ))}
      </div>
    </div>
  );
}

export default async function ModulePage({ params }: { params: Promise<{ module: string }> }) {
  const { module } = await params;
  const name = moduleNames[module] ?? "Module";
  const content = module === "schools" ? <SchoolsContent />
    : module === "academies" ? <AcademiesContent />
    : module === "book-rally" ? <BookRallyContent />
    : module === "amar-pathar" ? <AmarPatharContent />
    : module === "staff" ? <StaffContent />
    : null;

  return (
    <div className="min-h-screen bg-[#f7f9fc] p-5 lg:p-8">
      <div className="mx-auto max-w-6xl">
        <Link href="/" className="mb-5 inline-flex items-center gap-2 text-[13px] font-semibold text-slate-600 hover:text-slate-950"><ArrowLeft size={16} />Back to dashboard</Link>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"><div><p className="text-[12px] font-medium text-slate-400">Organization Management</p><h1 className="mt-1 text-2xl font-bold text-slate-950">{name}</h1></div>{module !== "schools" && <button className="h-10 rounded-lg bg-[#166534] px-4 text-[13px] font-bold text-white">+ Add New</button>}</div>
        <div className="mt-6 rounded-xl border border-slate-200 bg-white">
          <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-4 sm:flex-row">
            <div className="relative w-full sm:max-w-sm"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} /><input className="h-10 w-full rounded-lg border border-slate-200 pl-9 pr-3 text-[13px] outline-none focus:border-[#166534]" placeholder={`Search ${name.toLowerCase()}...`} /></div>
            <select className="h-10 rounded-lg border border-slate-200 px-3 text-[13px] text-slate-600" defaultValue="all"><option value="all">All schools</option><option>Bokakhat Jatiya Bidyalaya</option><option>Brahmaputra Jatiya Bidyalaya</option><option>Mohuramukh Jatiya Bidyalaya</option></select>
          </div>
          <div className="p-4 sm:p-6">
            {content ?? <div className="grid min-h-[320px] place-items-center p-8 text-center"><div><div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#edf5f0] text-[#166534]"><Search size={22} /></div><h2 className="mt-4 text-[15px] font-bold text-slate-800">{name} workspace</h2><p className="mx-auto mt-2 max-w-md text-[13px] leading-6 text-slate-500">This module route is ready for its operational records and workflows.</p></div></div>}
          </div>
        </div>
      </div>
    </div>
  );
}
