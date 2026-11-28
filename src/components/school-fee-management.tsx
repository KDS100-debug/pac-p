"use client";

import { useState } from "react";
import {
  BadgeDollarSign,
  CalendarDays,
  CircleAlert,
  Download,
  FileText,
  IndianRupee,
  ReceiptText,
  Users,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const sections = [
  "Overview",
  "Fee structures",
  "Student ledgers",
  "Generate invoices",
  "Outstanding fees",
  "Adjustments",
  "Reports",
] as const;

type FeeSection = (typeof sections)[number];

const statistics = [
  { label: "Total Expected Fees", icon: BadgeDollarSign },
  { label: "Total Fees Collected", icon: IndianRupee },
  { label: "Total Outstanding Fees", icon: IndianRupee },
  { label: "Current Month Collection", icon: CalendarDays },
  { label: "Previous Month Collection", icon: CalendarDays },
  { label: "Pending Payments", icon: ReceiptText },
  { label: "Verified Payments", icon: ReceiptText },
  { label: "Students with Outstanding Dues", icon: Users },
  { label: "Students with Zero Outstanding", icon: Users },
  { label: "Class-wise Fee Collection", icon: FileText },
];

const noData = (
  <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
    <p className="text-sm font-semibold text-slate-700">No fee records available</p>
    <p className="mt-1 text-xs text-slate-500">Connect the existing fee, invoice, and payment tables to load this data.</p>
  </div>
);

function FeeChart({ title, type }: { title: string; type: "area" | "bar" }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
      <h2 className="font-bold text-slate-900">{title}</h2>
      <div className="relative mt-3 h-56">
        <ResponsiveContainer width="100%" height="100%">
          {type === "area" ? (
            <AreaChart data={[]}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="month" /><YAxis /><Tooltip /><Area dataKey="amount" stroke="#166534" fill="#dcfce7" /></AreaChart>
          ) : (
            <BarChart data={[]}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="class" /><YAxis /><Tooltip /><Bar dataKey="amount" fill="#2563eb" radius={[4, 4, 0, 0]} /></BarChart>
          )}
        </ResponsiveContainer>
        <div className="absolute inset-0 grid place-items-center bg-white/80 text-center">
          <div><p className="text-sm font-medium text-slate-600">Chart data unavailable</p><p className="mt-1 text-xs text-slate-400">No financial values are being fabricated.</p></div>
        </div>
      </div>
    </section>
  );
}

function FeeOverview() {
  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5">
        {statistics.map((statistic) => {
          const Icon = statistic.icon;
          return (
            <article key={statistic.label} className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex items-start justify-between gap-2"><p className="text-sm font-medium text-slate-600">{statistic.label}</p><Icon size={18} className="shrink-0 text-slate-400" /></div>
              <p className="mt-3 text-2xl font-bold text-slate-400">—</p>
              <p className="mt-1 text-xs text-slate-400">Unavailable — awaiting database</p>
            </article>
          );
        })}
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        <FeeChart title="Monthly fee collection" type="area" />
        <FeeChart title="Class-wise fee collection" type="bar" />
      </div>
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
        Historical billing must use the fee version effective for each billing month. Existing invoices and verified payments must not be rewritten after a fee change.
      </div>
    </div>
  );
}

function FeeStructures() {
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <input aria-label="Search fee structures" placeholder="Search fee type or class" className="h-10 rounded-lg border border-slate-300 px-3 text-sm sm:col-span-2 lg:col-span-1" />
        <select aria-label="Filter structures by class" defaultValue="" className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-600"><option value="">All classes</option></select>
        <select aria-label="Filter structures by fee type" defaultValue="" className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-600"><option value="">All fee types</option><option>Monthly Fee</option><option>Admission Fee</option><option>Examination Fee</option><option>Other Fees</option></select>
        <select aria-label="Select academic session" defaultValue="" className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-600"><option value="">Select academic session</option></select>
      </div>
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full min-w-[980px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr>{["School", "Academic Session", "Class", "Fee Type", "Amount", "Effective From", "Effective Until", "Status", "Last Updated"].map((item) => <th key={item} className="px-3 py-3 font-semibold">{item}</th>)}</tr></thead>
          <tbody><tr><td colSpan={9} className="p-4">{noData}</td></tr></tbody>
        </table>
      </div>
      <p className="text-xs leading-5 text-slate-500">School Admins can view official fee versions and request changes. Editing remains unavailable until roles and permissions are connected.</p>
    </div>
  );
}

function StudentLedgers() {
  const columns = ["Student ID", "Student Name", "Father's Name", "School", "Class", "Academic Session", "Monthly Fee", "Admission Fee", "Examination Fee", "Other Fees", "Total Charged", "Verified Payments", "Adjustments", "Outstanding Balance"];
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-3">
        <input aria-label="Search student ledgers" placeholder="Search by student name or ID" className="h-10 rounded-lg border border-slate-300 px-3 text-sm" />
        <select aria-label="Filter ledgers by class" defaultValue="" className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-600"><option value="">All classes</option></select>
        <select aria-label="Filter ledgers by session" defaultValue="" className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-600"><option value="">Select academic session</option></select>
      </div>
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full min-w-[1600px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr>{columns.map((item) => <th key={item} className="px-3 py-3 font-semibold">{item}</th>)}</tr></thead>
          <tbody><tr><td colSpan={columns.length} className="p-4">{noData}</td></tr></tbody>
        </table>
      </div>
      <section className="rounded-xl border border-slate-200 bg-white p-4">
        <h2 className="font-bold text-slate-900">Monthly ledger details</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr>{["Billing Month", "Applicable Fee", "Invoice Number", "Amount Charged", "Amount Paid", "Outstanding Amount", "Payment Status"].map((item) => <th key={item} className="px-3 py-3 font-semibold">{item}</th>)}</tr></thead>
            <tbody><tr><td colSpan={7} className="p-3">{noData}</td></tr></tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function GenerateInvoices() {
  return (
    <div className="space-y-4">
      <section className="grid gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:grid-cols-2 xl:grid-cols-4">
        <label className="text-sm font-medium text-slate-700">Academic session<select disabled defaultValue="" className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-slate-100 px-3 text-sm"><option value="">Unavailable — database not connected</option></select></label>
        <label className="text-sm font-medium text-slate-700">Class<select disabled defaultValue="" className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-slate-100 px-3 text-sm"><option value="">Select class</option></select></label>
        <label className="text-sm font-medium text-slate-700">Billing month<input disabled type="month" className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-slate-100 px-3 text-sm" /></label>
        <div className="flex items-end"><button disabled className="h-10 w-full rounded-lg bg-slate-300 px-4 text-sm font-bold text-slate-500">Preview invoices</button></div>
      </section>
      <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm leading-6 text-blue-950">
        Invoice creation is disabled until fee versions, enrolled students, admission dates, and duplicate-invoice constraints can be verified against the database. Existing invoices must remain immutable.
      </div>
      {noData}
    </div>
  );
}

function OutstandingFees() {
  const columns = ["Student ID", "Student Name", "Class", "Total Fees Charged", "Verified Payments", "Approved Adjustments", "Outstanding Balance", "Oldest Unpaid Month", "Payment Status"];
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <select aria-label="Filter outstanding fees by class" defaultValue="" className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm"><option value="">All classes</option></select>
        <select aria-label="Filter outstanding fees by session" defaultValue="" className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm"><option value="">Select academic session</option></select>
        <input aria-label="Filter by billing month" type="month" className="h-10 rounded-lg border border-slate-300 px-3 text-sm" />
        <input aria-label="Minimum outstanding amount" type="number" min="0" placeholder="Minimum amount" className="h-10 rounded-lg border border-slate-300 px-3 text-sm" />
        <select aria-label="Filter outstanding payment status" defaultValue="" className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm"><option value="">All payment statuses</option><option>Pending</option><option>Partially paid</option><option>Overdue</option></select>
      </div>
      <div className="flex flex-wrap gap-2">
        {["Print statement", "Export CSV", "Export Excel", "Export PDF", "Send reminders"].map((label) => <button key={label} disabled title="Available when authorized data and permissions are configured" className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-slate-100 px-3 text-xs font-semibold text-slate-400"><Download size={14} />{label}</button>)}
      </div>
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full min-w-[1200px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr>{columns.map((item) => <th key={item} className="px-3 py-3 font-semibold">{item}</th>)}</tr></thead>
          <tbody><tr><td colSpan={columns.length} className="p-4">{noData}</td></tr></tbody>
        </table>
      </div>
    </div>
  );
}

function Adjustments() {
  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
        Adjustments never overwrite original fee charges. Every adjustment needs a reason, an authorized approver, and an immutable audit entry.
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <select disabled defaultValue="" aria-label="Adjustment type" className="h-10 rounded-lg border border-slate-300 bg-slate-100 px-3 text-sm"><option value="">Select adjustment type</option><option>Fee waiver</option><option>Discount</option><option>Scholarship adjustment</option><option>Correction</option><option>Approved refund adjustment</option><option>Other authorized adjustment</option></select>
        <button disabled className="h-10 rounded-lg bg-slate-300 px-4 text-sm font-bold text-slate-500">Request adjustment</button>
      </div>
      {noData}
    </div>
  );
}

function FeeReports() {
  const reports = ["Monthly fee collection", "Class-wise collection", "Student-wise collection", "Outstanding fees", "Unpaid monthly invoices", "Admission fee collection", "Examination fee collection", "Fee adjustment history", "Historical fee changes", "Academic-session summary"];
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {reports.map((report) => <article key={report} className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4"><div><h2 className="text-sm font-semibold text-slate-800">{report}</h2><p className="mt-1 text-xs text-slate-500">No connected data</p></div><button disabled aria-label={`Export ${report}`} className="rounded-lg border border-slate-200 bg-slate-100 p-2 text-slate-400" title="Exports require data and permission configuration"><Download size={16} /></button></article>)}
      </div>
      {noData}
    </div>
  );
}

export function SchoolFeeManagement() {
  const [activeSection, setActiveSection] = useState<FeeSection>("Overview");
  const content = activeSection === "Overview" ? <FeeOverview />
    : activeSection === "Fee structures" ? <FeeStructures />
    : activeSection === "Student ledgers" ? <StudentLedgers />
    : activeSection === "Generate invoices" ? <GenerateInvoices />
    : activeSection === "Outstanding fees" ? <OutstandingFees />
    : activeSection === "Adjustments" ? <Adjustments />
    : <FeeReports />;

  return (
    <div className="space-y-5">
      <div className="flex gap-2 overflow-x-auto border-b border-slate-200 pb-2" role="tablist" aria-label="Fee management sections">
        {sections.map((section) => (
          <button key={section} role="tab" aria-selected={activeSection === section} onClick={() => setActiveSection(section)} className={`shrink-0 rounded-lg px-3 py-2 text-sm font-semibold ${activeSection === section ? "bg-[#edf5f0] text-[#166534]" : "text-slate-600 hover:bg-white"}`}>
            {section}
          </button>
        ))}
      </div>
      <div className="flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
        <CircleAlert size={18} className="mt-0.5 shrink-0" />
        <p>Fee module preview only. No Supabase schema or live fee/payment records are connected. Amounts, invoice generation, adjustments, and exports remain unavailable rather than showing sample financial data.</p>
      </div>
      <div role="tabpanel">{content}</div>
    </div>
  );
}
