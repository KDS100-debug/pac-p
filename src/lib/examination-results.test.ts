import assert from "node:assert/strict";
import test from "node:test";
import {
  calculateOverallResult,
  calculateSubjectResult,
  examinationDefinitions,
  type ExaminationMark,
  type ResultPolicy,
} from "./examination-results";

const policy: ResultPolicy = {
  version: "default-v1",
  statusResolution: {
    absent: "zero",
    exempted: "exclude",
    not_applicable: "exclude",
    missing: "incomplete",
  },
  optionalSubjects: "include",
  negativeMarks: "reject",
};

const fullMarks: ExaminationMark[] = examinationDefinitions.map((exam) => ({
  examination: exam.name,
  status: "present",
  obtainedMarks: exam.maximumMarks,
}));

test("configured examination weightages total 100 percent", () => {
  assert.equal(examinationDefinitions.reduce((total, exam) => total + exam.weightage, 0), 100);
});

test("calculates weighted contributions and the configured grade", () => {
  const marks: ExaminationMark[] = [
    { examination: "First Unit Test", status: "present", obtainedMarks: 25 },
    { examination: "Half Yearly", status: "present", obtainedMarks: 50 },
    { examination: "Second Unit Test", status: "present", obtainedMarks: 25 },
    { examination: "Annual Examination", status: "present", obtainedMarks: 50 },
  ];

  const result = calculateSubjectResult(marks, policy);
  assert.equal(result.finalSubjectScore, 50);
  assert.equal(result.overallPercentage, 50);
  assert.equal(result.grade, "C+");
  assert.equal(result.passed, true);
  assert.equal(result.policyVersion, "default-v1");
});

test("30 percent is a passing score with grade D", () => {
  const marks: ExaminationMark[] = examinationDefinitions.map((exam) => ({
    examination: exam.name,
    status: "present",
    obtainedMarks: exam.maximumMarks * 0.3,
  }));
  const result = calculateSubjectResult(marks, policy);

  assert.equal(result.overallPercentage, 30);
  assert.equal(result.grade, "D");
  assert.equal(result.passed, true);
});

test("missing marks remain incomplete unless the policy explicitly resolves them", () => {
  const marks = fullMarks.slice(0, 3);
  assert.equal(calculateSubjectResult(marks, policy).status, "incomplete");

  const explicitZeroPolicy: ResultPolicy = {
    ...policy,
    statusResolution: { ...policy.statusResolution, missing: "zero" },
  };
  const result = calculateSubjectResult(marks, explicitZeroPolicy);
  assert.equal(result.status, "complete");
  assert.equal(result.finalSubjectScore, 50);
});

test("rejects out-of-range and duplicate marks", () => {
  assert.throws(
    () => calculateSubjectResult(
      [{ examination: "First Unit Test", status: "present", obtainedMarks: 51 }],
      policy,
    ),
    /between 0 and 50/,
  );
  assert.throws(
    () => calculateSubjectResult(
      [{ examination: "First Unit Test", status: "present", obtainedMarks: -1 }],
      policy,
    ),
    /Negative marks are not allowed/,
  );
  assert.throws(
    () => calculateSubjectResult([
      { examination: "First Unit Test", status: "present", obtainedMarks: 20 },
      { examination: "First Unit Test", status: "present", obtainedMarks: 30 },
    ], policy),
    /Duplicate marks entry/,
  );
});

test("allows negative marks only when the policy explicitly permits them", () => {
  const negativeAllowedPolicy: ResultPolicy = { ...policy, negativeMarks: "allow" };
  const marks = fullMarks.map((mark, index) => (
    index === 0 ? { ...mark, obtainedMarks: -5 } : mark
  ));
  const result = calculateSubjectResult(
    marks,
    negativeAllowedPolicy,
  );
  assert.equal(result.finalSubjectScore, 83.5);
});

test("excluded optional subjects do not affect overall result", () => {
  const excludedPolicy: ResultPolicy = { ...policy, optionalSubjects: "exclude" };
  const excludedSubject = calculateSubjectResult(fullMarks, excludedPolicy, true);
  const requiredSubject = calculateSubjectResult(fullMarks, policy);
  const overall = calculateOverallResult([excludedSubject, requiredSubject]);

  assert.equal(excludedSubject.status, "not_applicable");
  assert.equal(overall.overallPercentage, 100);
  assert.equal(overall.passed, true);
});

test("fails the overall result when any applicable subject is below 30 percent", () => {
  const failedSubject = calculateSubjectResult(
    examinationDefinitions.map((exam) => ({
      examination: exam.name,
      status: "present" as const,
      obtainedMarks: exam.maximumMarks * 0.29,
    })),
    policy,
  );
  const passedSubject = calculateSubjectResult(fullMarks, policy);
  const overall = calculateOverallResult([failedSubject, passedSubject]);

  assert.equal(overall.overallPercentage, 64.5);
  assert.equal(overall.passed, false);
});

test("rejects an overall result combining different policy versions", () => {
  const current = calculateSubjectResult(fullMarks, policy);
  const previous = calculateSubjectResult(fullMarks, { ...policy, version: "default-v0" });

  assert.throws(() => calculateOverallResult([current, previous]), /same calculation policy version/);
});
