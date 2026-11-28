"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";

type SchoolProfile = {
  name: string;
  large?: string;
  small?: string;
  code?: string;
  location?: string;
};

const initialSchools: SchoolProfile[] = [
  { name: "Bokakhat Jatiya Bidyalaya", large: "/images/SCHOOLS/s1l.png", small: "/images/SCHOOLS/s1s.png" },
  { name: "Brahmaputra Jatiya Bidyalaya", large: "/images/SCHOOLS/s2l.png", small: "/images/SCHOOLS/s2s.png" },
  { name: "Mohuramukh Jatiya Bidyalaya", large: "/images/SCHOOLS/s3l.jpg", small: "/images/SCHOOLS/S3s.jpeg" },
];

const achievementPhotos = Array.from({ length: 7 }, (_, index) => `/images/achivements/achievement${index + 1}.jpg`);

export function SchoolsContent() {
  const [schools, setSchools] = useState(initialSchools);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");

  function addSchool(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const code = String(formData.get("code") ?? "").trim().toUpperCase();
    const location = String(formData.get("location") ?? "").trim();

    if (schools.some((school) => school.name.toLowerCase() === name.toLowerCase())) {
      setError("A school with this name is already listed.");
      return;
    }

    if (schools.some((school) => school.code?.toLowerCase() === code.toLowerCase())) {
      setError("This school code is already in use.");
      return;
    }

    setSchools((current) => [...current, { name, code, location }]);
    setStatus(`${name} was added for this session. It will be lost on refresh because database storage is not configured.`);
    setError("");
    setIsDialogOpen(false);
    event.currentTarget.reset();
  }

  return (
    <div className="space-y-8">
      <div className="relative h-44 overflow-hidden rounded-xl bg-slate-900 sm:aspect-[2.4/1] sm:h-auto">
        <Image src="/images/SCHOOLS/home.jpeg" alt="Prayas schools" fill sizes="(max-width: 1024px) 100vw, 75vw" className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/75 via-slate-950/35 to-transparent" />
        <div className="absolute inset-y-0 left-0 right-0 flex max-w-xl flex-col justify-center p-5 text-white sm:p-8">
          <h2 className="text-xl font-bold sm:text-2xl">Our Schools</h2>
          <p className="mt-2 text-sm leading-6 text-white/85">Select a school to access its profile, academic information, and school portal.</p>
        </div>
        <Image src="/images/Prayas/SCHOOLLOGO.png" alt="Prayas school logo" width={64} height={64} className="absolute bottom-4 right-4 h-12 w-12 rounded-lg bg-white p-1.5 object-contain sm:h-16 sm:w-16" />
      </div>

      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-lg font-bold text-slate-900">School profiles</h2>
          {status && <p role="status" className="mt-1 text-sm text-amber-800">{status}</p>}
        </div>
        <button
          type="button"
          onClick={() => {
            setError("");
            setIsDialogOpen(true);
          }}
          className="h-10 rounded-lg bg-[#166534] px-4 text-[13px] font-bold text-white hover:bg-[#14532d] focus:outline-none focus:ring-2 focus:ring-[#166534] focus:ring-offset-2"
        >
          + Add New
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {schools.map((school) => (
          <article key={school.name} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div className="relative grid h-48 place-items-center bg-slate-50 p-5">
              {school.large ? (
                <Image src={school.large} alt={`${school.name} official logo`} width={220} height={180} className="h-full w-full object-contain" />
              ) : (
                <Image src="/images/Prayas/SCHOOLLOGO.png" alt="" width={100} height={100} className="h-24 w-24 object-contain" />
              )}
            </div>
            <div className="flex items-center gap-3 border-t border-slate-100 p-4">
              {school.small ? (
                <Image src={school.small} alt="" width={40} height={40} className="h-10 w-10 object-contain" />
              ) : (
                <Image src="/images/Prayas/SCHOOLLOGO.png" alt="" width={40} height={40} className="h-10 w-10 object-contain" />
              )}
              <div>
                <h3 className="text-sm font-bold text-slate-800">{school.name}</h3>
                {school.code && <p className="mt-1 text-xs text-slate-500">{school.code}{school.location ? ` · ${school.location}` : ""}</p>}
              </div>
            </div>
          </article>
        ))}
      </div>

      <section>
        <h2 className="mb-4 text-lg font-bold text-slate-900">Organization Achievements</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {achievementPhotos.map((src, index) => (
            <figure key={src} className="relative aspect-[4/3] overflow-hidden rounded-lg bg-slate-100">
              <Image src={src} alt={`Prayas organization achievement ${index + 1}`} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" className="object-cover" />
            </figure>
          ))}
        </div>
      </section>

      {isDialogOpen && (
        <div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-slate-950/50 p-4">
          <section role="dialog" aria-modal="true" aria-labelledby="add-school-title" className="w-full max-w-lg rounded-xl bg-white p-5 shadow-xl sm:p-6">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <h2 id="add-school-title" className="text-lg font-bold text-slate-900">Add a school</h2>
                <p className="mt-1 text-sm text-slate-500">Enter the new school profile details.</p>
              </div>
              <button type="button" onClick={() => setIsDialogOpen(false)} aria-label="Close dialog" className="rounded-md px-2 py-1 text-slate-500 hover:bg-slate-100">✕</button>
            </div>
            <p className="mb-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-900">
              Database storage is not configured. A new entry appears only for this browser session and is not retained after refresh.
            </p>
            <form onSubmit={addSchool} className="space-y-4">
              <label className="block text-sm font-medium text-slate-700">
                School name
                <input name="name" required maxLength={120} autoFocus className="mt-1 h-10 w-full rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-[#166534] focus:ring-2 focus:ring-[#166534]/15" />
              </label>
              <label className="block text-sm font-medium text-slate-700">
                School code
                <input name="code" required maxLength={24} className="mt-1 h-10 w-full rounded-lg border border-slate-300 px-3 text-sm uppercase outline-none focus:border-[#166534] focus:ring-2 focus:ring-[#166534]/15" />
              </label>
              <label className="block text-sm font-medium text-slate-700">
                Location
                <input name="location" required maxLength={120} className="mt-1 h-10 w-full rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-[#166534] focus:ring-2 focus:ring-[#166534]/15" />
              </label>
              {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setIsDialogOpen(false)} className="h-10 rounded-lg border border-slate-300 px-4 text-sm font-medium text-slate-700 hover:bg-slate-50">Cancel</button>
                <button type="submit" className="h-10 rounded-lg bg-[#166534] px-4 text-sm font-bold text-white hover:bg-[#14532d]">Add school</button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}
