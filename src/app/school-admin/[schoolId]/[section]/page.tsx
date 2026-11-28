import { notFound } from "next/navigation";
import { SchoolAdminWorkspace } from "@/components/school-admin-workspace";

export const instant = false;

const schoolIds = ["bokakhat", "brahmaputra", "mohuramukh"];
const sections = [
  "dashboard", "profile", "classes", "students", "admissions", "fees",
  "payments", "examinations", "marksheets", "staff", "notifications",
  "reports", "account",
];

export default async function SchoolAdminPage({
  params,
}: {
  params: Promise<{ schoolId: string; section: string }>;
}) {
  const { schoolId, section } = await params;
  if (!schoolIds.includes(schoolId) || !sections.includes(section)) notFound();

  return <SchoolAdminWorkspace schoolId={schoolId} section={section} />;
}
