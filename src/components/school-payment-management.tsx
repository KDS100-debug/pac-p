"use client";

import { useState } from "react";
import {
  ArrowLeftRight,
  Banknote,
  BadgeCheck,
  Building2,
  CalendarDays,
  CircleAlert,
  CircleDollarSign,
  Clock3,
  CreditCard,
  Download,
  FileCheck2,
  FileText,
  IndianRupee,
  Receipt,
  RefreshCw,
  Search,
  ShieldCheck,
  Smartphone,
  Users,
  WalletCards,
  XCircle,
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
  "Payment records",
  "Pending payments",
  "Submit payment",
  "Allocations",
  "Reconciliation",
  "Receipts",
  "Refunds & reversals",
  "Reports",
] as const;

type PaymentSection = (typeof sections)[number];

const statistics = [
  { label: "Total Payments Received", icon: CircleDollarSign },
  { label: "Total Verified Payments", icon: BadgeCheck },
  { label: "Total Pending Payments", icon: Clock3 },
  { label: "Total Rejected Payments", icon: XCircle },
  { label: "Total Reversed Payments", icon: RefreshCw },
  { label: "Today's Collection", icon: CalendarDays },
  { label: "This Month's Collection", icon: IndianRupee },
  { label: "UPI Collection", icon: Smartphone },
  { label: "Bank Transfer Collection", icon: Building2 },
  { label: "Cash Collection", icon: Banknote },
  { label: "Razorpay Collection", icon: CreditCard },
  { label: "Students with Pending Payments", icon: Users },
];

const noData = (
  <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
    <p className="text-sm font-semibold text-slate-700">No payment records available</p>
    <p className="mt-1 text-xs text-slate-500">Connect the existing school-scoped payment and invoice records to load this data.</p>
  </div>
);

function PaymentChart({ title, type }: { title: string; type: "area" | "bar" }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
      <h2 className="font-bold text-slate-900">{title}</h2>
      <div className="relative mt-3 h-56">
        <ResponsiveContainer width="100%" height="100%">
          {type === "area" ? (
            <AreaChart data={[]}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Area dataKey="amount" stroke="#166534" fill="#dcfce7" />
            </AreaChart>
          ) : (
            <BarChart data={[]}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="method" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="amount" fill="#2563eb" radius={[4, 4, 0, 0]} />
            </BarChart>
          )}
        </ResponsiveContainer>
        <div className="absolute inset-0 grid place-items-center bg-white/80 text-center">
          <div>
            <p className="text-sm font-medium text-slate-600">Chart data unavailable</p>
            <p className="mt-1 text-xs text-slate-400">No payment amounts are being fabricated.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function PaymentOverview() {
  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {statistics.map((statistic) => {
          const Icon = statistic.icon;
          return (
            <article key={statistic.label} className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-medium text-slate-600">{statistic.label}</p>
                <Icon size={18} className="shrink-0 text-slate-400" />
              </div>
              <p className="mt-3 text-2xl font-bold text-slate-400">—</p>
              <p className="mt-1 text-xs text-slate-400">Unavailable — awaiting database</p>
            </article>
          );
        })}
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        <PaymentChart title="Daily and monthly collection" type="area" />
        <PaymentChart title="Collection by payment method" type="bar" />
      </div>
      <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm leading-6 text-blue-950">
        Only verified and correctly allocated payments may reduce an invoice balance. Pending, rejected, reversed, and refunded transactions must not count as collected.
      </div>
    </div>
  );
}

function PaymentRecords() {
  const columns = [
    "Payment ID",
    "Transaction Date",
    "Student ID",
    "Student Name",
    "Father's Name",
    "Class",
    "Academic Session",
    "Amount",
    "Purpose",
    "Method",
    "Customer UTR / Reference",
    "Status",
    "Verified By",
    "Actions",
  ];

  return (
    <div className="space-y-4">
      <fieldset disabled className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <input aria-label="Search payments by student" placeholder="Search student name or ID" className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm disabled:bg-slate-100" />
        <input aria-label="Search payments by UTR or reference" placeholder="UTR / reference number" className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm disabled:bg-slate-100" />
        <select aria-label="Filter payments by class" defaultValue="" className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm disabled:bg-slate-100"><option value="">All classes</option></select>
        <select aria-label="Filter payments by academic session" defaultValue="" className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm disabled:bg-slate-100"><option value="">Select academic session</option></select>
        <select aria-label="Filter payments by method" defaultValue="" className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm disabled:bg-slate-100"><option value="">All methods</option><option>UPI</option><option>Bank Transfer</option><option>Cash</option><option>Razorpay</option></select>
        <select aria-label="Filter payments by status" defaultValue="" className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm disabled:bg-slate-100"><option value="">All statuses</option><option>Pending</option><option>Under Review</option><option>Verified</option><option>Rejected</option><option>Reversed</option><option>Refunded</option></select>
        <label className="text-xs text-slate-500">From date<input aria-label="Payment start date" type="date" className="mt-1 h-10 w-full rounded-lg border border-slate-300 px-3 text-sm disabled:bg-slate-100" /></label>
        <label className="text-xs text-slate-500">To date<input aria-label="Payment end date" type="date" className="mt-1 h-10 w-full rounded-lg border border-slate-300 px-3 text-sm disabled:bg-slate-100" /></label>
        <input aria-label="Minimum payment amount" type="number" min="0" placeholder="Minimum amount" className="h-10 rounded-lg border border-slate-300 px-3 text-sm disabled:bg-slate-100" />
        <input aria-label="Maximum payment amount" type="number" min="0" placeholder="Maximum amount" className="h-10 rounded-lg border border-slate-300 px-3 text-sm disabled:bg-slate-100" />
      </fieldset>
      <div className="flex flex-wrap gap-2">
        {["Export CSV", "Export Excel", "Export PDF"].map((label) => (
          <button key={label} disabled title="Exports require connected records and server-side permission checks" className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-slate-100 px-3 text-xs font-semibold text-slate-400">
            <Download size={14} />{label}
          </button>
        ))}
      </div>
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full min-w-[1800px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>{columns.map((column) => <th key={column} className="px-3 py-3 font-semibold">{column}</th>)}</tr>
          </thead>
          <tbody><tr><td colSpan={columns.length} className="p-4">{noData}</td></tr></tbody>
        </table>
      </div>
      <p className="text-xs text-slate-500">Customer-submitted UTR, bank statement reference, gateway transaction ID, gateway order ID, and internal payment ID are separate reference fields.</p>
    </div>
  );
}

function PendingPayments() {
  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
        Uploaded screenshots or submitted UTR values alone are not sufficient to verify a payment. Verification and rejection require an authorized server-side workflow and an audit record.
      </div>
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full min-w-[1200px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>{["Payment ID", "Student", "Invoice", "Amount", "Date", "Method", "Customer Reference", "Screenshot", "Status", "Review"].map((column) => <th key={column} className="px-3 py-3 font-semibold">{column}</th>)}</tr>
          </thead>
          <tbody><tr><td colSpan={10} className="p-4">{noData}</td></tr></tbody>
        </table>
      </div>
      <div className="flex flex-wrap gap-2">
        <button disabled title="Payment verification is unavailable until authorization and payment records are connected" className="h-9 rounded-lg bg-slate-300 px-4 text-xs font-bold text-slate-500">Verify selected</button>
        <button disabled title="Payment rejection is unavailable until authorization and payment records are connected" className="h-9 rounded-lg border border-slate-200 bg-slate-100 px-4 text-xs font-bold text-slate-400">Reject selected</button>
      </div>
    </div>
  );
}

function PaymentSubmission() {
  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm leading-6 text-blue-950">
        A submission must be linked to the signed-in student's identity, assigned school, and a valid invoice. This form is disabled until those relationships and server-side checks exist.
      </div>
      <fieldset disabled className="grid gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:grid-cols-2 xl:grid-cols-3">
        <label className="text-sm font-medium text-slate-700">Student ID<input required className="mt-1 h-10 w-full rounded-lg border border-slate-300 px-3 text-sm disabled:bg-slate-100" placeholder="Linked from authorized account" /></label>
        <label className="text-sm font-medium text-slate-700">Student name<input required className="mt-1 h-10 w-full rounded-lg border border-slate-300 px-3 text-sm disabled:bg-slate-100" placeholder="Linked from student record" /></label>
        <label className="text-sm font-medium text-slate-700">School<input required className="mt-1 h-10 w-full rounded-lg border border-slate-300 px-3 text-sm disabled:bg-slate-100" placeholder="Assigned school" /></label>
        <label className="text-sm font-medium text-slate-700">Class<input required className="mt-1 h-10 w-full rounded-lg border border-slate-300 px-3 text-sm disabled:bg-slate-100" placeholder="Student class" /></label>
        <label className="text-sm font-medium text-slate-700">Academic session<select required defaultValue="" className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm disabled:bg-slate-100"><option value="">Select session</option></select></label>
        <label className="text-sm font-medium text-slate-700">Invoice or fee reference<input required className="mt-1 h-10 w-full rounded-lg border border-slate-300 px-3 text-sm disabled:bg-slate-100" placeholder="Select an eligible invoice" /></label>
        <label className="text-sm font-medium text-slate-700">Payment amount<input required type="number" min="0.01" step="0.01" className="mt-1 h-10 w-full rounded-lg border border-slate-300 px-3 text-sm disabled:bg-slate-100" /></label>
        <label className="text-sm font-medium text-slate-700">Payment date<input required type="date" className="mt-1 h-10 w-full rounded-lg border border-slate-300 px-3 text-sm disabled:bg-slate-100" /></label>
        <label className="text-sm font-medium text-slate-700">Payment method<select required defaultValue="" className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm disabled:bg-slate-100"><option value="">Select method</option><option>UPI</option><option>Bank Transfer</option><option>Cash</option><option>Razorpay</option></select></label>
        <label className="text-sm font-medium text-slate-700">Customer UTR / transaction reference<input className="mt-1 h-10 w-full rounded-lg border border-slate-300 px-3 text-sm disabled:bg-slate-100" /></label>
        <label className="text-sm font-medium text-slate-700">Payment screenshot<input type="file" accept="image/*,application/pdf" className="mt-1 block w-full text-sm disabled:opacity-60" /></label>
        <label className="text-sm font-medium text-slate-700 sm:col-span-2 xl:col-span-3">Additional notes<textarea rows={3} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-100" /></label>
        <div className="sm:col-span-2 xl:col-span-3"><button disabled className="h-10 rounded-lg bg-slate-300 px-5 text-sm font-bold text-slate-500">Submit payment for review</button></div>
      </fieldset>
      <p className="text-xs text-slate-500">Cash and bank-entry workflows must capture the staff member who entered the payment and keep entry and verification permissions separate where required.</p>
    </div>
  );
}

function PaymentAllocations() {
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <article className="rounded-xl border border-slate-200 bg-white p-4"><h2 className="font-semibold text-slate-800">Verified and available</h2><p className="mt-2 text-sm text-slate-500">Payment allocation totals are unavailable.</p></article>
        <article className="rounded-xl border border-slate-200 bg-white p-4"><h2 className="font-semibold text-slate-800">Unallocated amount</h2><p className="mt-2 text-sm text-slate-500">Unallocated balances are unavailable.</p></article>
      </div>
      <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm leading-6 text-blue-950">
        Allocations must be limited to the verified available amount and invoices belonging to the same student and school. Duplicate allocations must be prevented transactionally.
      </div>
      {noData}
      <button disabled title="Allocation requires verified payment records and server-side authorization" className="h-9 rounded-lg bg-slate-300 px-4 text-xs font-bold text-slate-500">Allocate payment</button>
    </div>
  );
}

function PaymentReconciliation() {
  return (
    <div className="space-y-4">
      <fieldset disabled className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <input aria-label="Search by submitted UTR or reference" placeholder="Customer UTR / reference" className="h-10 rounded-lg border border-slate-300 px-3 text-sm disabled:bg-slate-100" />
        <input aria-label="Search by bank reference" placeholder="Bank statement reference" className="h-10 rounded-lg border border-slate-300 px-3 text-sm disabled:bg-slate-100" />
        <input aria-label="Search by gateway transaction ID" placeholder="Gateway transaction ID" className="h-10 rounded-lg border border-slate-300 px-3 text-sm disabled:bg-slate-100" />
        <input aria-label="Search by gateway order ID" placeholder="Gateway order ID" className="h-10 rounded-lg border border-slate-300 px-3 text-sm disabled:bg-slate-100" />
      </fieldset>
      <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
        Submitted UTRs and bank statement references may differ in format. Reconciliation must flag possible matches for review; it must not silently alter a verified payment.
      </div>
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full min-w-[1100px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr>{["Payment", "Submitted reference", "Bank reference", "Gateway ID", "Expected amount", "Statement amount", "Match status", "Reconciliation notes"].map((column) => <th key={column} className="px-3 py-3 font-semibold">{column}</th>)}</tr></thead>
          <tbody><tr><td colSpan={8} className="p-4">{noData}</td></tr></tbody>
        </table>
      </div>
      <button disabled title="Reconciliation actions require connected records and explicit permission" className="h-9 rounded-lg border border-slate-200 bg-slate-100 px-4 text-xs font-bold text-slate-400">Mark reconciliation status</button>
    </div>
  );
}

function PaymentReceipts() {
  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm leading-6 text-blue-950">
        Official receipts are available only for verified payments. Reprints must retain the original receipt number; pending submissions may receive only a clearly marked unverified acknowledgement.
      </div>
      <div className="flex flex-wrap gap-2">
        <fieldset disabled className="flex min-w-[240px] flex-1 gap-2">
          <input aria-label="Search receipts" placeholder="Search receipt or student ID" className="h-10 min-w-0 flex-1 rounded-lg border border-slate-300 px-3 text-sm disabled:bg-slate-100" />
          <button disabled aria-label="Search receipts" className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 bg-slate-100 text-slate-400"><Search size={16} /></button>
        </fieldset>
        <button disabled title="Receipts require verified payment records" className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-slate-100 px-3 text-xs font-semibold text-slate-400"><FileText size={15} />Print receipt</button>
      </div>
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full min-w-[1000px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr>{["Receipt Number", "Payment ID", "Student", "Date", "Amount", "Method", "Invoice allocation", "Verified status", "Reprint"].map((column) => <th key={column} className="px-3 py-3 font-semibold">{column}</th>)}</tr></thead>
          <tbody><tr><td colSpan={9} className="p-4">{noData}</td></tr></tbody>
        </table>
      </div>
      <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4">
        <Receipt size={18} className="mt-0.5 shrink-0 text-slate-400" />
        <p className="text-sm leading-6 text-slate-500">Receipt previews will use the verified transaction, school branding, invoice allocation, and remaining balance from the authorized records.</p>
      </div>
    </div>
  );
}

function RefundsAndReversals() {
  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
        Refunds and reversals must preserve the original payment and create separate authorized records with a reason. The ledger must be recalculated from those records, not by deleting or overwriting the original transaction.
      </div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {["Full refund", "Partial refund", "Payment reversal", "Incorrect payment correction"].map((label) => (
          <button key={label} disabled title="This workflow needs verified payment data and authorized server-side handling" className="flex min-h-20 items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left text-sm font-semibold text-slate-400">
            <ArrowLeftRight size={18} />{label}
          </button>
        ))}
      </div>
      {noData}
    </div>
  );
}

function PaymentReports() {
  const reports = [
    "Daily collection",
    "Monthly collection",
    "Class-wise collection",
    "Student-wise payment history",
    "Payment method-wise collection",
    "Pending verification",
    "Rejected payments",
    "Reversed payments",
    "Refunds",
    "Duplicate transaction alerts",
    "Reconciliation summary",
    "Outstanding balances",
  ];

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {reports.map((report) => (
          <article key={report} className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4">
            <div><h2 className="text-sm font-semibold text-slate-800">{report}</h2><p className="mt-1 text-xs text-slate-500">No connected data</p></div>
            <button disabled aria-label={`Export ${report}`} title="Exports require authorized data and permissions" className="rounded-lg border border-slate-200 bg-slate-100 p-2 text-slate-400"><Download size={16} /></button>
          </article>
        ))}
      </div>
      {noData}
    </div>
  );
}

export function SchoolPaymentManagement() {
  const [activeSection, setActiveSection] = useState<PaymentSection>("Overview");
  const content = activeSection === "Overview" ? <PaymentOverview />
    : activeSection === "Payment records" ? <PaymentRecords />
    : activeSection === "Pending payments" ? <PendingPayments />
    : activeSection === "Submit payment" ? <PaymentSubmission />
    : activeSection === "Allocations" ? <PaymentAllocations />
    : activeSection === "Reconciliation" ? <PaymentReconciliation />
    : activeSection === "Receipts" ? <PaymentReceipts />
    : activeSection === "Refunds & reversals" ? <RefundsAndReversals />
    : <PaymentReports />;

  return (
    <div className="space-y-5">
      <div className="flex gap-2 overflow-x-auto border-b border-slate-200 pb-2" role="tablist" aria-label="Payment management sections">
        {sections.map((section) => (
          <button
            key={section}
            role="tab"
            aria-selected={activeSection === section}
            onClick={() => setActiveSection(section)}
            className={`shrink-0 rounded-lg px-3 py-2 text-sm font-semibold ${activeSection === section ? "bg-[#edf5f0] text-[#166534]" : "text-slate-600 hover:bg-white"}`}
          >
            {section}
          </button>
        ))}
      </div>
      <div className="flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
        <CircleAlert size={18} className="mt-0.5 shrink-0" />
        <p>Payment module preview only. No Supabase connection or payment schema is available in this workspace. Payment submission, verification, allocation, refunds, receipts, and exports remain disabled until school-scoped authorization and audit controls are implemented.</p>
      </div>
      {activeSection === "Overview" && (
        <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm leading-6 text-slate-600">
          <ShieldCheck size={18} className="mt-0.5 shrink-0 text-slate-400" />
          <p>Razorpay secrets and webhooks must be handled server-side with signature verification and idempotency. Bank and customer references remain separately stored for reconciliation.</p>
        </div>
      )}
      <div role="tabpanel">{content}</div>
    </div>
  );
}
