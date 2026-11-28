export const examinationDefinitions = [
  { name: "First Unit Test", maximumMarks: 50, weightage: 15 },
  { name: "Half Yearly", maximumMarks: 100, weightage: 20 },
  { name: "Second Unit Test", maximumMarks: 50, weightage: 15 },
  { name: "Annual Examination", maximumMarks: 100, weightage: 50 },
] as const;

export type ExaminationType = (typeof examinationDefinitions)[number]["name"];
export type MarkStatus = "present" | "absent" | "exempted" | "not_applicable" | "missing";
type NonPresentStatus = Exclude<MarkStatus, "present">;
type StatusResolution = "zero" | "exclude" | "incomplete";

export interface ExaminationMark {
  examination: ExaminationType;
  status: MarkStatus;
  obtainedMarks?: number;
}

export interface ResultPolicy {
  version: string;
  statusResolution: Record<NonPresentStatus, StatusResolution>;
  optionalSubjects: "include" | "exclude";
  negativeMarks: "reject" | "allow";
}

export interface SubjectResult {
  status: "complete" | "incomplete" | "not_applicable";
  policyVersion: string;
  finalSubjectScore: number | null;
  totalApplicableWeight: number;
  overallPercentage: number | null;
  grade: "A+" | "A" | "B+" | "B" | "C+" | "C" | "D" | "E" | null;
  passed: boolean | null;
}

export interface OverallResult {
  status: "complete" | "incomplete";
  policyVersion: string | null;
  weightedMarksEarned: number | null;
  weightedMarksPossible: number | null;
  overallPercentage: number | null;
  grade: SubjectResult["grade"];
  passed: boolean | null;
}

const weightageTotal = examinationDefinitions.reduce((total, exam) => total + exam.weightage, 0);

if (weightageTotal !== 100) {
  throw new Error(`Examination weightages must total 100; received ${weightageTotal}.`);
}

function gradeFor(percentage: number): NonNullable<SubjectResult["grade"]> {
  if (percentage >= 90) return "A+";
  if (percentage >= 80) return "A";
  if (percentage >= 70) return "B+";
  if (percentage >= 60) return "B";
  if (percentage >= 50) return "C+";
  if (percentage >= 40) return "C";
  if (percentage >= 30) return "D";
  return "E";
}

function isValidResolution(value: string | undefined): value is StatusResolution {
  return value === "zero" || value === "exclude" || value === "incomplete";
}

export function calculateSubjectResult(
  marks: ExaminationMark[],
  policy: ResultPolicy,
  isOptional = false,
): SubjectResult {
  if (!policy.version.trim()) {
    throw new Error("A result calculation policy version is required.");
  }

  const marksByExamination = new Map<ExaminationType, ExaminationMark>();
  for (const mark of marks) {
    if (!examinationDefinitions.some((exam) => exam.name === mark.examination)) {
      throw new Error(`Unknown examination type: ${mark.examination}.`);
    }
    if (marksByExamination.has(mark.examination)) {
      throw new Error(`Duplicate marks entry for ${mark.examination}.`);
    }
    marksByExamination.set(mark.examination, mark);
  }

  if (isOptional && policy.optionalSubjects === "exclude") {
    return {
      status: "not_applicable",
      policyVersion: policy.version,
      finalSubjectScore: null,
      totalApplicableWeight: 0,
      overallPercentage: null,
      grade: null,
      passed: null,
    };
  }

  let weightedMarksEarned = 0;
  let weightedMarksPossible = 0;

  for (const exam of examinationDefinitions) {
    const mark = marksByExamination.get(exam.name);
    const status = mark?.status ?? "missing";

    if (status === "present") {
      if (typeof mark?.obtainedMarks !== "number" || !Number.isFinite(mark.obtainedMarks)) {
        throw new Error(`Obtained marks are required for ${exam.name}.`);
      }
      if (mark.obtainedMarks < 0 && policy.negativeMarks !== "allow") {
        throw new Error(`Negative marks are not allowed for ${exam.name}.`);
      }
      if (mark.obtainedMarks > exam.maximumMarks) {
        throw new Error(`Marks for ${exam.name} must be between 0 and ${exam.maximumMarks}.`);
      }
      weightedMarksEarned += (mark.obtainedMarks / exam.maximumMarks) * exam.weightage;
      weightedMarksPossible += exam.weightage;
      continue;
    }

    const resolution = policy.statusResolution[status];
    if (!isValidResolution(resolution)) {
      throw new Error(`A valid result policy is required for ${status} marks.`);
    }
    if (resolution === "incomplete") {
      return {
        status: "incomplete",
        policyVersion: policy.version,
        finalSubjectScore: null,
        totalApplicableWeight: weightedMarksPossible,
        overallPercentage: null,
        grade: null,
        passed: null,
      };
    }
    if (resolution === "zero") {
      weightedMarksPossible += exam.weightage;
    }
  }

  if (weightedMarksPossible === 0) {
    return {
      status: "not_applicable",
      policyVersion: policy.version,
      finalSubjectScore: null,
      totalApplicableWeight: 0,
      overallPercentage: null,
      grade: null,
      passed: null,
    };
  }

  const overallPercentage = (weightedMarksEarned / weightedMarksPossible) * 100;
  return {
    status: "complete",
    policyVersion: policy.version,
    finalSubjectScore: weightedMarksEarned,
    totalApplicableWeight: weightedMarksPossible,
    overallPercentage,
    grade: gradeFor(overallPercentage),
    passed: overallPercentage >= 30,
  };
}

export function calculateOverallResult(subjectResults: SubjectResult[]): OverallResult {
  const policyVersions = new Set(subjectResults.map((result) => result.policyVersion));
  if (policyVersions.size > 1) {
    throw new Error("All subject results must use the same calculation policy version.");
  }
  const policyVersion = subjectResults[0]?.policyVersion ?? null;

  if (subjectResults.some((result) => result.status === "incomplete")) {
    return {
      status: "incomplete",
      policyVersion,
      weightedMarksEarned: null,
      weightedMarksPossible: null,
      overallPercentage: null,
      grade: null,
      passed: null,
    };
  }

  const applicableResults = subjectResults.filter(
    (result) => result.status === "complete" && result.overallPercentage !== null,
  );
  if (applicableResults.length === 0) {
    return {
      status: "incomplete",
      policyVersion,
      weightedMarksEarned: null,
      weightedMarksPossible: null,
      overallPercentage: null,
      grade: null,
      passed: null,
    };
  }

  const weightedMarksEarned = applicableResults.reduce(
    (total, result) => total + (result.finalSubjectScore ?? 0),
    0,
  );
  const weightedMarksPossible = applicableResults.reduce(
    (total, result) => total + result.totalApplicableWeight,
    0,
  );
  const overallPercentage = (weightedMarksEarned / weightedMarksPossible) * 100;
  const allApplicableSubjectsPassed = applicableResults.every((result) => result.passed === true);

  return {
    status: "complete",
    policyVersion,
    weightedMarksEarned,
    weightedMarksPossible,
    overallPercentage,
    grade: gradeFor(overallPercentage),
    passed: allApplicableSubjectsPassed && overallPercentage >= 30,
  };
}
