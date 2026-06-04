import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Calendar,
  Clock,
  ExternalLink,
  FileText,
  Globe2,
  GraduationCap,
  Users,
} from 'lucide-react';
import { WEBINAR_REGISTRATION_EMBED_URL, WEBINAR_REGISTRATION_URL } from '@/lib/links';

export const metadata: Metadata = {
  title: 'Webinar Registration | NUTELS Nigeria',
  description:
    'Register for the NUTELS one-day webinar: From Undergraduate Student Project to International Paper. Open to final-year engineering students.',
};

export default function WebinarPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-blue-900 text-white">
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_110%_70%_at_50%_-25%,rgba(255,255,255,0.07),transparent_52%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_100%_85%,rgba(52,211,153,0.08),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_0%_60%,rgba(59,130,246,0.06),transparent_45%)]" />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-blue-200 transition hover:text-white"
          >
            <ArrowLeft size={16} aria-hidden />
            Back to home
          </Link>

          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-16">
            <div className="min-w-0 lg:max-w-xl xl:max-w-2xl">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
                One-day webinar · NUTELS Nigeria
              </p>
              <h1 className="text-balance text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl">
                From undergraduate student project to{' '}
                <span className="text-emerald-400">international paper</span>
              </h1>
              <p className="mt-4 max-w-2xl text-lg text-blue-100">
                Turn your ideas into impact. Share your work with the world — built for final-year telecom
                engineering students.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={WEBINAR_REGISTRATION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-900/30 transition hover:bg-emerald-400"
                >
                  Open form in new tab
                  <ExternalLink size={16} aria-hidden />
                </a>
                <a
                  href="#register"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold backdrop-blur transition hover:bg-white/15"
                >
                  Scroll to embedded form
                  <ArrowRight size={16} aria-hidden />
                </a>
              </div>
              <dl className="mt-10 grid gap-4 sm:grid-cols-3">
                <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                  <Calendar className="mt-0.5 shrink-0 text-emerald-300" size={22} aria-hidden />
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-wide text-blue-200">Date</dt>
                    <dd className="font-semibold">19 June 2026</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                  <Clock className="mt-0.5 shrink-0 text-emerald-300" size={22} aria-hidden />
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-wide text-blue-200">Time</dt>
                    <dd className="font-semibold">10:00 AM (WAT)</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                  <GraduationCap className="mt-0.5 shrink-0 text-emerald-300" size={22} aria-hidden />
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-wide text-blue-200">Who</dt>
                    <dd className="font-semibold">Final-year engineering students</dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="flex min-w-0 justify-center lg:justify-end">
              <figure className="mx-auto w-full max-w-md sm:max-w-lg lg:mx-0 lg:ml-auto lg:mr-0">
                <Image
                  src="/webinar-image-01.jpeg"
                  alt="NUTELS Nigeria webinar: From undergraduate project to international paper — 19 June 2026"
                  width={1600}
                  height={2133}
                  className="h-auto w-full rounded-2xl border border-white/20 bg-slate-900/40 object-contain shadow-2xl ring-1 ring-white/10"
                  sizes="(max-width: 1024px) min(100vw, 28rem), (max-width: 1280px) 40vw, 32rem"
                  priority
                />
                <figcaption className="mt-3 text-center text-xs text-blue-200/90 lg:text-right">
                  Official webinar artwork
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <section className="mb-14">
          <h2 className="mb-6 text-center text-2xl font-bold text-slate-900">Why attend</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
              <div className="mb-4 inline-flex rounded-full bg-blue-100 p-3 text-blue-900">
                <BarChart3 size={24} aria-hidden />
              </div>
              <h3 className="mb-2 font-semibold text-slate-900">Early professional development</h3>
              <p className="text-sm leading-relaxed text-slate-600">
                Build essential skills and position yourself for future success in research and industry.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
              <div className="mb-4 inline-flex rounded-full bg-emerald-100 p-3 text-emerald-900">
                <Globe2 size={24} aria-hidden />
              </div>
              <h3 className="mb-2 font-semibold text-slate-900">Gain visibility</h3>
              <p className="text-sm leading-relaxed text-slate-600">
                Learn how to showcase your project to a wider audience and attract the right attention.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
              <div className="mb-4 inline-flex rounded-full bg-violet-100 p-3 text-violet-900">
                <FileText size={24} aria-hidden />
              </div>
              <h3 className="mb-2 font-semibold text-slate-900">Boost your CV</h3>
              <p className="text-sm leading-relaxed text-slate-600">
                Strengthen your academic and professional profile with credible, real-world exposure.
              </p>
            </div>
          </div>
        </section>

        <section id="register" className="scroll-mt-24">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Webinar registration</h2>
              <p className="mt-1 text-slate-600">
                For final-year telecom students — complete the Google Form below. Limited slots available.
              </p>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <Users size={16} className="text-blue-900" aria-hidden />
              <span>Prefer full screen?</span>
              <a
                href={WEBINAR_REGISTRATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-blue-900 underline-offset-4 hover:underline"
              >
                Open the form
              </a>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl ring-1 ring-slate-900/5">
            <iframe
              title="NUTELS webinar registration — Google Form"
              src={WEBINAR_REGISTRATION_EMBED_URL}
              width="100%"
              height={1850}
              className="min-h-[720px] w-full border-0 bg-white"
            />
          </div>
        </section>
      </div>
    </div>
  );
}
