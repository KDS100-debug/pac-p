"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Bell, ChevronDown, IndianRupee, UserRound, Users,
} from "lucide-react";
import {
  Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";

const chartData = [
  { month: "Apr", students: 860 }, { month: "May", students: 920 },
  { month: "Jun", students: 980 }, { month: "Jul", students: 1040 },
  { month: "Aug", students: 1120 }, { month: "Sep", students: 1180 },
];

const schools = [
  { name: "Bokakhat Jatiya Bidyalaya", students: 742, dues: "₹1.8L", logo: "/images/SCHOOLS/s1s.png" },
  { name: "Brahmaputra Jatiya Bidyalaya", students: 628, dues: "₹1.2L", logo: "/images/SCHOOLS/s2s.png" },
  { name: "Mohuramukh Jatiya Bidyalaya", students: 536, dues: "₹94K", logo: "/images/SCHOOLS/S3s.jpeg" },
];

const achievements = Array.from({ length: 7 }, (_, index) => `/images/achivements/achievement${index + 1}.jpg`);

export function Dashboard() {
  return (
    <main className="p-4 sm:p-7">
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div><h1 className="text-[22px] font-bold text-slate-950">Good morning, Super Admin</h1><p className="mt-1 text-[13px] text-slate-500">Here is today&apos;s organization overview.</p></div>
            <button className="h-10 rounded-lg bg-[#166534] px-4 text-[13px] font-bold text-white shadow-sm shadow-green-900/10">+ New Admission</button>
          </div>

          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              ["Total Students", "1,906", "+48 this month", "bg-blue-50 text-blue-600", Users],
              ["Total Admissions", "264", "+18 this month", "bg-emerald-50 text-emerald-600", UserRound],
              ["Fees Collected", "₹18.7L", "78% of target", "bg-amber-50 text-amber-600", IndianRupee],
              ["Pending Verification", "23", "12 require action", "bg-violet-50 text-violet-600", Bell],
            ].map(([label, value, detail, style, Icon]) => (
              <div key={String(label)} className="rounded-xl border border-slate-200 bg-white p-5">
                <div className="flex items-start justify-between"><div><p className="text-[12px] font-medium text-slate-500">{String(label)}</p><p className="mt-2 text-[26px] font-bold tracking-tight text-slate-950">{String(value)}</p></div><div className={`grid h-10 w-10 place-items-center rounded-lg ${String(style)}`}><Icon size={19} /></div></div>
                <p className="mt-3 text-[11px] font-medium text-slate-400">{String(detail)}</p>
              </div>
            ))}
          </section>

          <section className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1.7fr)_minmax(280px,.8fr)]">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="mb-5 flex items-center justify-between"><div><h2 className="text-[15px] font-bold text-slate-900">Student Growth</h2><p className="mt-1 text-[11px] text-slate-400">Academic session overview</p></div><button className="flex h-9 items-center gap-2 rounded-lg border border-slate-200 px-3 text-[12px] font-medium text-slate-600">Last 6 months <ChevronDown size={13} /></button></div>
              <div className="h-[280px]"><ResponsiveContainer width="100%" height="100%"><AreaChart data={chartData} margin={{ left: -20, right: 8, top: 5 }}><defs><linearGradient id="studentFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2563eb" stopOpacity={0.18} /><stop offset="100%" stopColor="#2563eb" stopOpacity={0} /></linearGradient></defs><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#edf0f5" /><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 11 }} /><YAxis axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 11 }} /><Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 12 }} /><Area type="monotone" dataKey="students" stroke="#2563eb" strokeWidth={2.5} fill="url(#studentFill)" /></AreaChart></ResponsiveContainer></div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h2 className="text-[15px] font-bold text-slate-900">Schools Overview</h2><p className="mt-1 text-[11px] text-slate-400">Current student distribution</p>
              <div className="mt-5 space-y-3">{schools.map((school) => (<Link href="/schools" key={school.name} className="flex items-center gap-3 rounded-lg border border-slate-100 p-3 transition hover:border-slate-200 hover:bg-slate-50"><div className="relative h-10 w-10 shrink-0"><Image src={school.logo} alt={`${school.name} logo`} fill sizes="40px" className="object-contain" /></div><div className="min-w-0 flex-1"><p className="truncate text-[12px] font-bold text-slate-800">{school.name}</p><p className="mt-1 text-[11px] text-slate-400">{school.students} students</p></div><div className="text-right"><p className="text-[12px] font-bold text-slate-800">{school.dues}</p><p className="mt-1 text-[10px] text-slate-400">Outstanding</p></div></Link>))}</div>
            </div>
          </section>

          <section className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-2">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <div className="p-5">
                <h2 className="text-[15px] font-bold text-slate-900">About Prayas</h2>
                <p className="mt-1 text-[12px] text-slate-500">A glimpse into the organization</p>
              </div>
              <video
                className="aspect-video w-full bg-slate-950 object-contain"
                controls
                playsInline
                preload="metadata"
                poster="/images/Prayas/logo.jpg"
              >
                <source src="/images/Prayas/INTRO%20LOGO%20VIDEO.mp4" type="video/mp4" />
                Your browser does not support embedded video.
              </video>
              <div className="grid grid-cols-2 gap-3 p-4">
                <figure>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-slate-100">
                    <Image src="/images/Prayas/prayas.jpeg" alt="Prayas organization photo" fill sizes="(max-width: 1280px) 50vw, 30vw" className="object-cover" />
                  </div>
                  <figcaption className="mt-2 text-[11px] text-slate-500">Prayas</figcaption>
                </figure>
                <figure>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-slate-100">
                    <Image src="/images/Prayas/prayas2.jpeg" alt="Prayas organization photo" fill sizes="(max-width: 1280px) 50vw, 30vw" className="object-cover" />
                  </div>
                  <figcaption className="mt-2 text-[11px] text-slate-500">Prayas</figcaption>
                </figure>
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="mb-4 flex items-end justify-between">
                <div><h2 className="text-[15px] font-bold text-slate-900">Achievements</h2><p className="mt-1 text-[11px] text-slate-400">Moments from the organization</p></div>
                <Link href="/schools" className="text-[12px] font-semibold text-[#166534] hover:underline">View gallery</Link>
              </div>
              <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
                {achievements.map((src, index) => (
                  <div key={src} className="relative aspect-square overflow-hidden rounded-lg bg-slate-100">
                    <Image src={src} alt={`Prayas organization achievement ${index + 1}`} fill sizes="(max-width: 640px) 25vw, 12vw" className="object-cover" />
                  </div>
                ))}
              </div>
              <div className="mt-5 flex items-center gap-3 rounded-lg bg-[#f7f9fc] p-3">
                <Image src="/images/Prayas/logo.jpg" alt="Prayas Adyayan Chakra logo" width={42} height={42} className="h-[42px] w-[42px] rounded-md object-contain" />
                <p className="text-[12px] leading-5 text-slate-600">Prayas Adyayan Chakra<br /><span className="text-slate-400">Learning and community, together.</span></p>
              </div>
            </div>
          </section>
          <footer className="mt-8 flex items-center gap-3 border-t border-slate-200 py-5">
            <Image src="/images/Prayas/logo.jpg" alt="" width={32} height={32} className="h-8 w-8 rounded object-contain" />
            <p className="text-[11px] text-slate-500">Prayas Adyayan Chakra · Organization Management</p>
          </footer>
    </main>
  );
}
