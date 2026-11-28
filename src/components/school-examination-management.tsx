"use client";

import { useState } from "react";
import {
  BookOpenCheck,
  CalendarDays,
  ChartNoAxesColumnIncreasing,
  CheckCircle2,
  CircleAlert,
  ClipboardCheck,
  Download,
  FileCheck2,
  GraduationCap,
  ListChecks,
  NotebookPen,
  Printer,
  ShieldCheck,
  Users,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { examinationDefinitions } from "@/lib/examination-results";

const sections = [
  "Overview",
  "Examinations",
  "Subjects",
  "Schedule",
  "Enrollment",
  "Marks entry",
  "Review & approval",
  "Reports",
] as const;

type ExaminationSection = (typeof sections)[number];

const statistics = [
  { label: "Total Examinations", icon: BookOpenCheck },
  { label: "Upcoming Examinations", icon: CalendarDays },
  { label: "Completed Examinations", icon: CheckCircle2 },
  { label: "Total Students", icon: Users },
  { label: "Marks Entry Completed", icon: ClipboardCheck },
  { label: "Marks Entry Pending", icon: NotebookPen },
  { label: "Results Under Review", icon: ListChecks },
  { label: "Results Approved", icon: FileCheck2 },
  { label: "Results Published", icon: GraduationCap },
  { label: "Class-wise Examination Progress", icon: ChartNoAxesColumnIncreasing },
];

const noData = (
  <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
    <p className="text-sm font-semibold text-slate-700">No examination records available</p>
    <p className="mt-1 text-xs text-slate-500">Connect the authorized school, student, subject, and result records to load this data.</p>
  </div>
);

function EmptyChart({ title }: { title: string }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
      <h2 className="font-bold text-slate-900">{title}</h2>
      <div className="relative mt-3 h-56">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={[]}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="class" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="progress" fill="#2563eb" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 grid place-items-center bg-white/80 text-center">
          <div><p className="text-sm font-medium text-slate-600">Chart data unavailable</p><p className="mt-1 text-xs text-slate-400">No examination records are being fabricated.</p></div>
        </div>
      </div>
    </section>
  );
}

function ExaminationOverview() {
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
        <EmptyChart title="Class-wise examination progress" />
        <EmptyChart title="Marks entry completion" />
      </div>
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full min-w-[700px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr>{["Examination", "Maximum Marks", "Weightage", "Configuration"].map((item) => <th key={item} className="px-4 py-3 font-semibold">{item}</th>)}</tr></thead>
          <tbody>{examinationDefinitions.map((exam) => (
            <tr key={exam.name} className="border-t border-slate-100">
              <td className="px-4 py-3 font-medium text-slate-800">{exam.name}</td>
              <td className="px-4 py-3 text-slate-600">{exam.maximumMarks}</td>
              <td className="px-4 py-3 text-slate-600">{exam.weightage}%</td>
              <td className="px-4 py-3 text-slate-500">Default policy</td>
            </tr>
          ))}</tbody>
        </table>
      </div>
      <p className="text-xs text-slate-500">Configured default weightage total: {examinationDefinitions.reduce((sum, exam) => sum + exam.weightage, 0)}%. Existing approved results must retain their calculation policy version.</p>
    </div>
  );
}

function Examinations() {
  return (
    <div className="space-y-4">
      <fieldset disabled className="grid gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:grid-cols-2 xl:grid-cols-3">
        <label className="text-sm font-medium text-slate-700">Examination name<select defaultValue="" className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm disabled:bg-slate-100"><option value="">Select examination</option>{examinationDefinitions.map((exam) => <option key={exam.name}>{exam.name}</option>)}</select></label>
        <label className="text-sm font-medium text-slate-700">Academic session<select defaultValue="" className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm disabled:bg-slate-100"><option value="">Select session</option></select></label>
        <label className="text-sm font-medium text-slate-700">School<input readOnly value="Assigned school — requires authentication" className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-slate-100 px-3 text-sm" /></label>
        <label className="text-sm font-medium text-slate-700">Start date<input type="date" className="mt-1 h-10 w-full rounded-lg border border-slate-300 px-3 text-sm disabled:bg-slate-100" /></label>
        <label className="text-sm font-medium text-slate-700">End date<input type="date" className="mt-1 h-10 w-full rounded-lg border border-slate-300 px-3 text-sm disabled:bg-slate-100" /></label>
        <label className="text-sm font-medium text-slate-700">Result publication date<input type="date" className="mt-1 h-10 w-full rounded-lg border border-slate-300 px-3 text-sm disabled:bg-slate-100" /></label>
        <label className="text-sm font-medium text-slate-700">Applicable classes<input placeholder="Select authorized classes" className="mt-1 h-10 w-full rounded-lg border border-slate-300 px-3 text-sm disabled:bg-slate-100" /></label>
        <label className="text-sm font-medium text-slate-700">Examination status<select defaultValue="" className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm disabled:bg-slate-100"><option value="">Select status</option><option>Planned</option><option>Scheduled</option><option>In progress</option><option>Completed</option></select></label>
        <label className="text-sm font-medium text-slate-700 sm:col-span-2 xl:col-span-3">Instructions<textarea rows={3} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-100" /></label>
        <div className="sm:col-span-2 xl:col-span-3"><button disabled className="h-10 rounded-lg bg-slate-300 px-5 text-sm font-bold text-slate-500">Save examination</button></div>
      </fieldset>
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr>{["Examination", "Academic Session", "Classes", "Start Date", "End Date", "Publication Date", "Status"].map((item) => <th key={item} className="px-3 py-3 font-semibold">{item}</th>)}</tr></thead>
          <tbody><tr><td colSpan={7} className="p-4">{noData}</td></tr></tbody>
        </table>
      </div>
      <p className="text-xs text-slate-500">Changes to dates or classes must not silently alter marks or approved results already associated with an examination.</p>
    </div>
  );
}

function Subjects() {
  const columns = ["Subject ID", "Code", "English Name", "Assamese Name", "Class", "Maximum Marks", "Type", "Requirement", "Status"];
  return (
    <div className="space-y-4">
      <fieldset disabled className="grid gap-3 rounded-xl border border-slate-200 bg-white p-5 sm:grid-cols-2 xl:grid-cols-3">
        <input aria-label="Subject code" placeholder="Subject code" className="h-10 rounded-lg border border-slate-300 px-3 text-sm disabled:bg-slate-100" />
        <input aria-label="Subject name in English" placeholder="Subject name in English" className="h-10 rounded-lg border border-slate-300 px-3 text-sm disabled:bg-slate-100" />
        <input aria-label="Subject name in Assamese" placeholder="Subject name in Assamese" className="h-10 rounded-lg border border-slate-300 px-3 text-sm disabled:bg-slate-100" />
        <select aria-label="Subject class" defaultValue="" className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm disabled:bg-slate-100"><option value="">Select class</option></select>
        <input aria-label="Subject maximum marks" type="number" min="1" placeholder="Maximum marks" className="h-10 rounded-lg border border-slate-300 px-3 text-sm disabled:bg-slate-100" />
        <select aria-label="Subject type" defaultValue="" className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm disabled:bg-slate-100"><option value="">Subject type</option><option>Core</option><option>Elective</option><option>Practical</option></select>
      </fieldset>
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full min-w-[1100px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr>{columns.map((column) => <th key={column} className="px-3 py-3 font-semibold">{column}</th>)}</tr></thead>
          <tbody><tr><td colSpan={columns.length} className="p-4">{noData}</td></tr></tbody>
        </table>
      </div>
      <p className="text-xs text-slate-500">Subject changes must be versioned or otherwise preserve the definitions used by previously approved examinations.</p>
    </div>
  );
}

function Schedule() {
  return (
    <div className="space-y-4">
      <fieldset disabled className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <select aria-label="Timetable class filter" defaultValue="" className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm disabled:bg-slate-100"><option value="">Select class</option></select>
        <select aria-label="Timetable examination filter" defaultValue="" className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm disabled:bg-slate-100"><option value="">Select examination</option></select>
        <button disabled className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-100 px-3 text-xs font-semibold text-slate-400"><Printer size={15} />Print timetable</button>
        <button disabled className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-100 px-3 text-xs font-semibold text-slate-400"><Download size={15} />Export PDF</button>
      </fieldset>
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full min-w-[1000px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr>{["Class", "Subject", "Examination Date", "Start Time", "End Time", "Maximum Marks", "Room", "Instructions"].map((item) => <th key={item} className="px-3 py-3 font-semibold">{item}</th>)}</tr></thead>
          <tbody><tr><td colSpan={8} className="p-4">{noData}</td></tr></tbody>
        </table>
      </div>
    </div>
  );
}

function Enrollment() {
  return (
    <div className="space-y-4">
      <fieldset disabled className="grid gap-3 sm:grid-cols-3">
        <select aria-label="Enrollment academic session" defaultValue="" className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm disabled:bg-slate-100"><option value="">Select academic session</option></select>
        <select aria-label="Enrollment class" defaultValue="" className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm disabled:bg-slate-100"><option value="">Select class</option></select>
        <button disabled className="h-10 rounded-lg bg-slate-300 px-4 text-sm font-bold text-slate-500">Load active students</button>
      </fieldset>
      <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm leading-6 text-blue-950">
        Examination enrollment must reference central student records and retain a snapshot of eligibility for this examination. It must not create another student record.
      </div>
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full min-w-[850px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr>{["Enroll", "Student ID", "Student Name", "Father's Name", "Class", "Roll Number", "Eligibility"].map((item) => <th key={item} className="px-3 py-3 font-semibold">{item}</th>)}</tr></thead>
          <tbody><tr><td colSpan={7} className="p-4">{noData}</td></tr></tbody>
        </table>
      </div>
      <button disabled className="h-9 rounded-lg bg-slate-300 px-4 text-xs font-bold text-slate-500">Confirm enrollment</button>
    </div>
  );
}

function MarksEntry() {
  return (
    <div className="space-y-4">
      <fieldset disabled className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {["Academic session", "Examination", "Class", "Subject"].map((label) => (
          <label key={label} className="text-xs font-medium text-slate-600">{label}<select defaultValue="" className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm disabled:bg-slate-100"><option value="">Select {label.toLowerCase()}</option></select></label>
        ))}
        <button disabled className="h-10 rounded-lg bg-slate-300 px-4 text-sm font-bold text-slate-500">Load enrolled students</button>
      </fieldset>
      <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
        Missing marks remain incomplete unless an explicitly configured policy says otherwise. Present marks must be between zero and the subject maximum; absent, exempted, and not-applicable statuses are separate.
      </div>
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full min-w-[1100px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr>{["Student ID", "Student Name", "Father's Name", "Roll Number", "Subject", "Maximum Marks", "Obtained Marks", "Attendance Status", "Remarks"].map((item) => <th key={item} className="px-3 py-3 font-semibold">{item}</th>)}</tr></thead>
          <tbody><tr><td colSpan={9} className="p-4">{noData}</td></tr></tbody>
        </table>
      </div>
      <div className="flex flex-wrap gap-2">
        {["Save draft", "Validate entries", "Submit for review"].map((label) => <button key={label} disabled title="Marks workflows require authenticated teacher/operator assignments and connected records" className="h-9 rounded-lg bg-slate-300 px-4 text-xs font-bold text-slate-500">{label}</button>)}
      </div>
    </div>
  );
}

function ReviewAndApproval() {
  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
        Approved results are immutable through ordinary editing. Corrections, approval, and publication require separate authorized actions with an actor, timestamp, prior status, new status, and reason.
      </div>
      <div className="flex flex-wrap gap-2">
        {["Draft", "Submitted", "Under Review", "Correction Required", "Approved", "Published"].map((status) => <span key={status} className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600">{status}</span>)}
      </div>
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full min-w-[1000px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr>{["Examination", "Class", "Subject", "Marks Complete", "Missing Marks", "Current Status", "Last Reviewed", "Actions"].map((item) => <th key={item} className="px-3 py-3 font-semibold">{item}</th>)}</tr></thead>
          <tbody><tr><td colSpan={8} className="p-4">{noData}</td></tr></tbody>
        </table>
      </div>
      <div className="flex flex-wrap gap-2">
        {["Request correction", "Approve results", "Publish results"].map((label) => <button key={label} disabled title="Review actions require assigned reviewer permissions and audit history" className="h-9 rounded-lg bg-slate-300 px-4 text-xs font-bold text-slate-500">{label}</button>)}
      </div>
    </div>
  );
}

function ExaminationReports() {
  const reports = [
    "Student-wise results",
    "Subject-wise performance",
    "Class-wise performance",
    "Examination-wise results",
    "Pass and fail statistics",
    "Grade distribution",
    "Missing marks",
    "Marks entry completion",
    "Teacher-wise marks submission",
  ];
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {reports.map((report) => <article key={report} className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4"><div><h2 className="text-sm font-semibold text-slate-800">{report}</h2><p className="mt-1 text-xs text-slate-500">No connected data</p></div><button disabled aria-label={`Export ${report}`} title="Exports require authorized examination data" className="rounded-lg border border-slate-200 bg-slate-100 p-2 text-slate-400"><Download size={16} /></button></article>)}
      </div>
      {noData}
    </div>
  );
}

export function SchoolExaminationManagement() {
  const [activeSection, setActiveSection] = useState<ExaminationSection>("Overview");
  const content = activeSection === "Overview" ? <ExaminationOverview />
    : activeSection === "Examinations" ? <Examinations />
    : activeSection === "Subjects" ? <Subjects />
    : activeSection === "Schedule" ? <Schedule />
    : activeSection === "Enrollment" ? <Enrollment />
    : activeSection === "Marks entry" ? <MarksEntry />
    : activeSection === "Review & approval" ? <ReviewAndApproval />
    : <ExaminationReports />;

  return (
    <div className="space-y-5">
      <div className="flex gap-2 overflow-x-auto border-b border-slate-200 pb-2" role="tablist" aria-label="Examination management sections">
        {sections.map((section) => <button key={section} role="tab" aria-selected={activeSection === section} onClick={() => setActiveSection(section)} className={`shrink-0 rounded-lg px-3 py-2 text-sm font-semibold ${activeSection === section ? "bg-[#edf5f0] text-[#166534]" : "text-slate-600 hover:bg-white"}`}>{section}</button>)}
      </div>
      <div className="flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
        <CircleAlert size={18} className="mt-0.5 shrink-0" />
        <p>Examination module preview only. No Supabase connection or examination schema is available in this workspace. Enrollment, marks, approvals, publication, and exports remain disabled until school-scoped authorization and audit controls are implemented.</p>
      </div>
      {activeSection === "Overview" && <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm leading-6 text-slate-600"><ShieldCheck size={18} className="mt-0.5 shrink-0 text-slate-400" /><p>Marksheets should consume approved results from the shared calculation service at <code className="rounded bg-slate-100 px-1">src/lib/examination-results.ts</code>; no second calculation is performed in this workspace.</p></div>}
      <div role="tabpanel">{content}</div>
    </div>
  );
}
