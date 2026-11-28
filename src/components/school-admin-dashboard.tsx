"use client";

import {
  Activity,
  BadgeCheck,
  BookOpenCheck,
  CircleAlert,
  ClipboardList,
  GraduationCap,
  IndianRupee,
  UserPlus,
  Users,
  Wallet,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const metrics = [
  { label: "Total Students", icon: Users, tone: "bg-blue-50 text-blue-700" },
  { label: "Active Students", icon: GraduationCap, tone: "bg-emerald-50 text-emerald-700" },
  { label: "Total Classes", icon: BookOpenCheck, tone: "bg-violet-50 text-violet-700" },
  { label: "New Admissions", icon: UserPlus, tone: "bg-amber-50 text-amber-700" },
  { label: "Pending Admissions", icon: ClipboardList, tone: "bg-orange-50 text-orange-700" },
  { label: "Student Verified", icon: BadgeCheck, tone: "bg-teal-50 text-teal-700" },
  { label: "Payment Verified", icon: BadgeCheck, tone: "bg-cyan-50 text-cyan-700" },
  { label: "Total Fee Collection", icon: IndianRupee, tone: "bg-green-50 text-green-700" },
  { label: "Pending Payments", icon: Wallet, tone: "bg-rose-50 text-rose-700" },
  { label: "Outstanding Fees", icon: IndianRupee, tone: "bg-red-50 text-red-700" },
  { label: "Examinations Completed", icon: BookOpenCheck, tone: "bg-indigo-50 text-indigo-700" },
  { label: "Marksheets Issued", icon: ClipboardList, tone: "bg-purple-50 text-purple-700" },
];

const emptyChartData: Array<Record<string, string | number>> = [];
const paymentColors = ["#16a34a", "#f59e0b", "#dc2626", "#64748b"];

function ChartEmptyState({ message }: { message: string }) {
  return (
    <div className="absolute inset-0 grid place-items-center px-4 text-center">
      <div>
        <Activity className="mx-auto text-slate-300" size={24} />
        <p className="mt-2 text-sm font-medium text-slate-600">{message}</p>
        <p className="mt-1 text-xs text-slate-400">Connect school records to display this chart.</p>
      </div>
    </div>
  );
}

function ChartPanel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
      <h2 className="font-bold text-slate-900">{title}</h2>
      <div className="relative mt-3 h-56" aria-label={`${title} chart`}>
        {children}
        <ChartEmptyState message="No chart data available" />
      </div>
    </section>
  );
}

export function SchoolAdminDashboard() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-end">
        <label className="block flex-1 text-xs font-semibold text-slate-600">
          Academic session
          <select disabled defaultValue="" className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-slate-100 px-3 text-sm text-slate-500 sm:max-w-xs" title="Academic sessions will load from the school database">
            <option value="">Unavailable — database not connected</option>
          </select>
        </label>
        <label className="block flex-1 text-xs font-semibold text-slate-600">
          Date range
          <select disabled defaultValue="" className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-slate-100 px-3 text-sm text-slate-500 sm:max-w-xs" title="Date ranges will be applied to connected school data">
            <option value="">Unavailable — database not connected</option>
          </select>
        </label>
        <p className="max-w-sm text-xs leading-5 text-slate-500">Filters and totals will use only the authenticated admin&apos;s assigned school.</p>
      </div>

      <section aria-label="School statistics" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <motion.article
              key={metric.label}
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, delay: Math.min(index * 0.025, 0.25) }}
              className="rounded-xl border border-slate-200 bg-white p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-slate-600">{metric.label}</p>
                  <p className="mt-3 text-2xl font-bold tracking-tight text-slate-400" aria-label={`${metric.label}: unavailable`}>—</p>
                </div>
                <span className={`grid h-10 w-10 place-items-center rounded-lg ${metric.tone}`}><Icon size={19} /></span>
              </div>
              <p className="mt-2 text-xs text-slate-400">Awaiting connected school records</p>
            </motion.article>
          );
        })}
      </section>

      <section aria-label="School analytics" className="grid gap-4 xl:grid-cols-2">
        <ChartPanel title="Monthly fee collection">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={emptyChartData}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="month" /><YAxis /><Tooltip /><Area dataKey="amount" stroke="#166534" fill="#dcfce7" /></AreaChart>
          </ResponsiveContainer>
        </ChartPanel>
        <ChartPanel title="Class-wise student distribution">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={emptyChartData}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="className" /><YAxis /><Tooltip /><Bar dataKey="students" fill="#2563eb" radius={[4, 4, 0, 0]} /></BarChart>
          </ResponsiveContainer>
        </ChartPanel>
        <ChartPanel title="Admission statistics">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={emptyChartData}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="status" /><YAxis /><Tooltip /><Bar dataKey="count" fill="#d97706" radius={[4, 4, 0, 0]} /></BarChart>
          </ResponsiveContainer>
        </ChartPanel>
        <ChartPanel title="Payment verification">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart><Pie data={emptyChartData} dataKey="count" nameKey="status" outerRadius={76}>{emptyChartData.map((item, index) => <Cell key={String(item.status)} fill={paymentColors[index % paymentColors.length]} />)}</Pie><Tooltip /></PieChart>
          </ResponsiveContainer>
        </ChartPanel>
        <div className="xl:col-span-2">
          <ChartPanel title="Examination performance overview">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={emptyChartData}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="exam" /><YAxis /><Tooltip /><Bar dataKey="average" fill="#7c3aed" radius={[4, 4, 0, 0]} /></BarChart>
            </ResponsiveContainer>
          </ChartPanel>
        </div>
      </section>

      <section className="grid gap-4 xl:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-bold text-slate-900">Recent activities</h2>
          <p className="mt-1 text-sm text-slate-500">School-scoped actions, ordered by date and time.</p>
          <div className="mt-4 rounded-lg border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
            <p className="text-sm font-medium text-slate-700">No activity records available</p>
            <p className="mt-1 text-xs text-slate-500">Activity history will appear when the authorized audit log is connected.</p>
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-bold text-slate-900">Important alerts</h2>
          <div className="mt-4 flex gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4">
            <CircleAlert className="mt-0.5 shrink-0 text-amber-700" size={18} />
            <div><p className="text-sm font-semibold text-amber-950">Live school data is not connected</p><p className="mt-1 text-xs leading-5 text-amber-900">Statistics, payment alerts, admissions, and marksheet eligibility are unavailable until the database and school authorization policies are configured.</p></div>
          </div>
          <div className="mt-3 rounded-lg border border-slate-200 p-4 text-sm text-slate-600">No additional alerts can be determined without school records.</div>
        </div>
      </section>
    </div>
  );
}
