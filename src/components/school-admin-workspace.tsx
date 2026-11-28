import Image from "next/image";
import { Info } from "lucide-react";
import { SchoolAdminDashboard } from "@/components/school-admin-dashboard";
import { SchoolFeeManagement } from "@/components/school-fee-management";
import { SchoolPaymentManagement } from "@/components/school-payment-management";

const schools = {
  bokakhat: { name: "Bokakhat Jatiya Bidyalaya", logo: "/images/SCHOOLS/s1l.png" },
  brahmaputra: { name: "Brahmaputra Jatiya Bidyalaya", logo: "/images/SCHOOLS/s2l.png" },
  mohuramukh: { name: "Mohuramukh Jatiya Bidyalaya", logo: "/images/SCHOOLS/s3l.jpg" },
} as const;

type SchoolId = keyof typeof schools;

function isSchoolId(value: string): value is SchoolId {
  return Object.prototype.hasOwnProperty.call(schools, value);
}

const schoolClasses = [
  "ANKUR", "KUHI", "HUPAN", "I", "II", "III", "IV", "V", "VI", "VII",
  "VIII", "IX", "X", "XI-ARTS", "XI-COMMERCE", "XI-SCIENCE", "XII-ARTS",
  "XII-COMMERCE", "XII-SCIENCE",
];

const sectionTitles: Record<string, string> = {
  dashboard: "Dashboard",
  profile: "School Profile",
  classes: "Classes",
  students: "Students",
  admissions: "Admissions",
  fees: "Fees",
  payments: "Payments",
  examinations: "Examinations",
  marksheets: "Marksheets",
  staff: "Teachers & Staff",
  notifications: "Notifications",
  reports: "Reports",
  account: "My Account",
};

const emptyRecords = (
  <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 px-5 py-10 text-center">
    <p className="font-semibold text-slate-700">No school records loaded</p>
    <p className="mt-1 text-sm text-slate-500">Connect the authorized school database to view records here.</p>
  </div>
);

function ClassesSection() {
  return (
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="border-b border-slate-100 p-4">
        <h2 className="font-bold text-slate-900">Available classes</h2>
        <p className="mt-1 text-sm text-slate-500">Student counts and class records are not yet connected.</p>
      </div>
      <div className="grid grid-cols-2 gap-2 p-4 sm:grid-cols-3 lg:grid-cols-4">
        {schoolClasses.map((className) => (
          <div key={className} className="rounded-lg border border-slate-200 px-3 py-3">
            <p className="font-semibold text-slate-800">{className}</p>
            <p className="mt-1 text-xs text-slate-500">Student count unavailable</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function StudentsSection() {
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_200px_200px]">
        <input aria-label="Search students" placeholder="Search name, ID, parent, phone, or class" className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none focus:border-[#166534]" />
        <select aria-label="Filter by class" defaultValue="" className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-600"><option value="">All classes</option>{schoolClasses.map((name) => <option key={name}>{name}</option>)}</select>
        <select aria-label="Filter by academic session" defaultValue="" className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-600"><option value="">Select academic session</option></select>
      </div>
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr>{["Student", "Student ID", "Class", "Session", "Student verified", "Payment verified"].map((item) => <th key={item} className="px-4 py-3 font-semibold">{item}</th>)}</tr></thead>
          <tbody><tr><td colSpan={6} className="p-4">{emptyRecords}</td></tr></tbody>
        </table>
      </div>
      <p className="text-xs text-slate-500">Student verification and payment verification are separate statuses. Neither is editable until authorization and school records are configured.</p>
    </div>
  );
}

function AdmissionsSection() {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">{["Pending", "Under Review", "Approved", "Rejected"].map((status) => <span key={status} className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600">{status}</span>)}</div>
      {emptyRecords}
      <p className="text-xs text-slate-500">Approvals, rejections, correction requests, and student linking require authorized server-side workflows.</p>
    </div>
  );
}

function ExaminationsSection() {
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {["First Unit Test", "Half Yearly", "Second Unit Test", "Annual Examination"].map((exam) => <article key={exam} className="rounded-xl border border-slate-200 bg-white p-4"><h2 className="font-semibold text-slate-800">{exam}</h2><p className="mt-2 text-sm text-slate-500">Schedule and marks entry unavailable</p></article>)}
      </div>
      {emptyRecords}
      <p className="text-xs text-slate-500">Examination weightages, grading rules, and missing-mark policies must come from the approved configuration.</p>
    </div>
  );
}

function MarksheetsSection() {
  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
        Official PDF downloads must be authorized on the server for every request. An issued marksheet stays issued if dues are outstanding, but download access must remain restricted until the verified balance is zero.
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {["Issued", "Eligible to download", "Restricted by outstanding dues", "Correction / reprint history"].map((label) => <article key={label} className="rounded-xl border border-slate-200 bg-white p-4"><p className="text-sm font-semibold text-slate-800">{label}</p><p className="mt-2 text-sm text-slate-500">No marksheet records connected</p></article>)}
      </div>
      <p className="text-sm text-slate-600">&quot;Your marksheet has been issued, but downloading is restricted due to pending fees. Please clear your outstanding dues.&quot;</p>
    </div>
  );
}

function SimpleRecordsSection({ section }: { section: string }) {
  const notes: Record<string, string> = {
    staff: "Staff and teacher assignments will be shown only after their school association is verified.",
    notifications: "Notices and reminders must target only this school's students and authorized staff.",
    reports: "Exports will be available after records and role permissions are connected.",
    account: "Sign-in, assigned school, and role permissions are not configured.",
  };
  return <div className="space-y-4"><p className="text-sm text-slate-600">{notes[section]}</p>{emptyRecords}</div>;
}

export function SchoolAdminWorkspace({ schoolId, section }: { schoolId: string; section: string }) {
  if (!isSchoolId(schoolId)) return null;
  const school = schools[schoolId];
  const content = section === "dashboard" ? <SchoolAdminDashboard />
    : section === "profile" ? (
      <div className="grid gap-5 rounded-xl border border-slate-200 bg-white p-5 md:grid-cols-[220px_1fr]">
        <div className="relative mx-auto aspect-square w-full max-w-[220px]">
          <Image src={school.logo} alt={`${school.name} official school logo`} fill sizes="220px" className="object-contain" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-900">{school.name}</h2>
          <dl className="mt-4 grid gap-3 sm:grid-cols-2">
            {["Address", "Contact number", "Email address", "Academic sessions", "Available classes"].map((field) => <div key={field} className="rounded-lg bg-slate-50 p-3"><dt className="text-xs text-slate-500">{field}</dt><dd className="mt-1 text-sm font-medium text-slate-700">Not configured</dd></div>)}
          </dl>
        </div>
      </div>
    )
    : section === "classes" ? <ClassesSection />
    : section === "students" ? <StudentsSection />
    : section === "admissions" ? <AdmissionsSection />
    : section === "fees" ? <SchoolFeeManagement />
    : section === "payments" ? <SchoolPaymentManagement />
    : section === "examinations" ? <ExaminationsSection />
    : section === "marksheets" ? <MarksheetsSection />
    : <SimpleRecordsSection section={section} />;

  return (
    <main className="min-h-screen p-4 sm:p-7">
      <div className="mx-auto max-w-6xl">
        <div className="mb-5 flex items-center gap-3">
          <div className="relative h-12 w-12 shrink-0 rounded-lg bg-white p-1 shadow-sm">
            <Image src={school.logo} alt="" fill sizes="48px" className="object-contain p-1" />
          </div>
          <div><p className="text-xs font-medium text-slate-500">{school.name}</p><h1 className="text-xl font-bold text-slate-950">{sectionTitles[section]}</h1></div>
        </div>
        <div className="mb-5 flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
          <Info size={19} className="mt-0.5 shrink-0" />
          <p>Preview workspace only. No real records are loaded, and school access is not authenticated or enforced by the database. Connect Supabase Auth, server-side authorization, and Row Level Security before using confidential information.</p>
        </div>
        {content}
      </div>
    </main>
  );
}
