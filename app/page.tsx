import Link from 'next/link';
import Image from 'next/image';
import {
  Target,
  Rocket,
  Handshake,
  ArrowRight,
  Calendar,
  TrendingUp,
  Mic2,
} from 'lucide-react';
import { MEMBERSHIP_FORM_URL } from '@/lib/links';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-blue-900 py-20 text-white">
        {/* Soft light pools only — avoids busy patterns behind text */}
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_110%_70%_at_50%_-25%,rgba(255,255,255,0.07),transparent_52%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_100%_85%,rgba(52,211,153,0.08),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_0%_60%,rgba(59,130,246,0.06),transparent_45%)]" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300/90">
                National Union of Telecommunications Students
              </p>
              <h1 className="mb-6 text-4xl font-bold leading-tight md:text-5xl">
                Unity, excellence & innovation
                <span className="mt-2 block text-blue-200">NUTELS Nigeria</span>
              </h1>
              <p className="mb-8 text-xl leading-relaxed text-blue-100">
                Fostering collaboration and strong foundations in telecommunications education across Nigeria.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  href="/webinar"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-8 py-3.5 text-center text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-900/25 transition hover:bg-emerald-400"
                >
                  <Mic2 size={18} aria-hidden />
                  Webinar registration
                </Link>
                <a
                  href={MEMBERSHIP_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-8 py-3.5 text-center text-sm font-semibold text-blue-950 transition hover:bg-blue-50"
                >
                  Join NUTELS
                  <ArrowRight size={18} aria-hidden />
                </a>
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center rounded-xl border-2 border-white/40 px-8 py-3.5 text-center text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
                >
                  Learn more
                </Link>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="relative h-64 w-64 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl ring-1 ring-white/10 backdrop-blur-sm md:h-72 md:w-72">
                <Image src="/nutels-logo.png" alt="NUTELS Logo" fill className="object-contain p-4" priority />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured webinar */}
      <section className="border-b border-emerald-900/15 bg-gradient-to-r from-emerald-50 via-white to-blue-50 py-10">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-10 lg:px-8">
          <div className="flex min-w-0 flex-col gap-6 sm:flex-row sm:items-center">
            <div className="relative hidden aspect-[4/5] w-36 shrink-0 overflow-hidden rounded-2xl border border-emerald-200/60 bg-slate-100 shadow-lg sm:block sm:w-40 md:w-44">
              <Image
                src="/webinar-image-01.jpeg"
                alt="NUTELS webinar promotional flyer"
                fill
                className="object-contain p-1.5"
                sizes="176px"
              />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wide text-emerald-800">Featured · June 2026</p>
              <h2 className="mt-1 text-xl font-bold text-slate-900 md:text-2xl">
                One-day webinar: project to international paper
              </h2>
              <p className="mt-2 max-w-2xl text-slate-600">
                For final-year engineering students — register on our webinar page (embedded Google Form + full
                details).
              </p>
            </div>
          </div>
          <div className="flex w-full min-w-0 flex-col gap-3 sm:max-w-xs sm:flex-row sm:items-center lg:w-auto lg:flex-col lg:items-stretch">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[220px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-md sm:hidden">
              <Image
                src="/webinar-image-01.jpeg"
                alt="NUTELS webinar flyer"
                fill
                className="object-contain p-2"
                sizes="220px"
              />
            </div>
            <Link
              href="/webinar"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-slate-800"
            >
              Register for webinar
              <ArrowRight size={18} aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="bg-slate-50 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 text-center md:grid-cols-4">
            <div className="rounded-2xl border border-slate-200/80 bg-white py-6 shadow-sm">
              <div className="mb-2 text-4xl font-bold text-blue-900">50+</div>
              <div className="text-sm text-slate-600">Institutions</div>
            </div>
            <div className="rounded-2xl border border-slate-200/80 bg-white py-6 shadow-sm">
              <div className="mb-2 text-4xl font-bold text-blue-900">5000+</div>
              <div className="text-sm text-slate-600">Members</div>
            </div>
            <div className="rounded-2xl border border-slate-200/80 bg-white py-6 shadow-sm">
              <div className="mb-2 text-4xl font-bold text-blue-900">100+</div>
              <div className="text-sm text-slate-600">Events</div>
            </div>
            <div className="rounded-2xl border border-slate-200/80 bg-white py-6 shadow-sm">
              <div className="mb-2 text-4xl font-bold text-blue-900">6</div>
              <div className="text-sm text-slate-600">Zones</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">About NUTELS</h2>
            <p className="mx-auto max-w-3xl text-lg leading-relaxed text-gray-600">
              A non-political, non-religious, non-profit academic and professional student body 
              for all students studying Telecommunications or related disciplines across institutions of higher learning in Nigeria.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="rounded-2xl bg-blue-50 p-6 text-center ring-1 ring-blue-100/80 transition hover:shadow-md">
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
                <Target className="text-blue-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                Foster unity and collaboration among telecommunication students nationwide while promoting academic excellence.
              </p>
            </div>
            <div className="rounded-2xl bg-emerald-50 p-6 text-center ring-1 ring-emerald-100/80 transition hover:shadow-md">
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
                <Rocket className="text-emerald-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Innovation</h3>
              <p className="text-gray-600 leading-relaxed">
                Promote research, innovation, and capacity building in telecommunications and related fields.
              </p>
            </div>
            <div className="rounded-2xl bg-purple-50 p-6 text-center ring-1 ring-purple-100/80 transition hover:shadow-md">
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-purple-100">
                <Handshake className="text-purple-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Partnership</h3>
              <p className="text-gray-600 leading-relaxed">
                Collaborate with government bodies, industry stakeholders, and professional associations.
              </p>
            </div>
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/about"
              className="inline-flex items-center rounded-xl bg-blue-900 px-6 py-3 font-semibold text-white transition hover:bg-blue-800"
            >
              Learn More About Us
              <ArrowRight size={18} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Recent News */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-center justify-between gap-4">
            <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">Latest News</h2>
            <Link
              href="/news"
              className="text-blue-900 font-semibold hover:underline inline-flex items-center"
            >
              View All News
              <ArrowRight size={18} className="ml-1" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* Placeholder News Items */}
            <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition hover:shadow-lg">
              <div className="h-48 bg-gradient-to-br from-blue-400 to-blue-600"></div>
              <div className="p-6">
                <div className="text-sm text-gray-500 mb-2">March 15, 2024</div>
                <h3 className="text-xl font-semibold mb-2">National Convention 2024</h3>
                <p className="text-gray-600 leading-relaxed">
                  Join us for the annual national convention featuring workshops, elections, and networking opportunities.
                </p>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition hover:shadow-lg">
              <div className="h-48 bg-gradient-to-br from-emerald-400 to-emerald-600"></div>
              <div className="p-6">
                <div className="text-sm text-gray-500 mb-2">March 10, 2024</div>
                <h3 className="text-xl font-semibold mb-2">Hackathon Registration Open</h3>
                <p className="text-gray-600 leading-relaxed">
                  Registration is now open for the annual telecommunications hackathon. Showcase your innovation!
                </p>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition hover:shadow-lg">
              <div className="h-48 bg-gradient-to-br from-purple-400 to-purple-600"></div>
              <div className="p-6">
                <div className="text-sm text-gray-500 mb-2">March 5, 2024</div>
                <h3 className="text-xl font-semibold mb-2">New Chapter Established</h3>
                <p className="text-gray-600 leading-relaxed">
                  We're excited to welcome our newest institutional chapter. Expanding our reach across Nigeria.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-center justify-between gap-4">
            <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">Upcoming Events</h2>
            <Link
              href="/programs"
              className="text-blue-900 font-semibold hover:underline inline-flex items-center"
            >
              View Calendar
              <ArrowRight size={18} className="ml-1" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-emerald-200/80 bg-gradient-to-br from-emerald-50/80 to-white py-5 pl-6 pr-4 shadow-sm ring-1 ring-emerald-900/5">
              <div className="mb-2 flex items-center gap-2">
                <Mic2 className="text-emerald-700" size={18} aria-hidden />
                <div className="text-sm font-medium text-emerald-900">19 June 2026 · 10:00 AM</div>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-slate-900">Webinar: project to international paper</h3>
              <p className="mb-4 leading-relaxed text-slate-600">
                Final-year engineering students — registration via Google Form on our webinar page.
              </p>
              <Link
                href="/webinar"
                className="inline-flex items-center font-semibold text-emerald-800 underline-offset-4 hover:underline"
              >
                Register
                <ArrowRight size={16} className="ml-1" aria-hidden />
              </Link>
            </div>
            <div className="rounded-2xl border border-slate-200 py-5 pl-6 pr-4">
              <div className="mb-2 flex items-center gap-2">
                <Calendar className="text-blue-900" size={18} aria-hidden />
                <div className="text-sm text-gray-500">April 20–22, 2024</div>
              </div>
              <h3 className="mb-2 text-xl font-semibold">National Convention 2024</h3>
              <p className="mb-4 leading-relaxed text-gray-600">
                Annual gathering featuring elections, policy reviews, workshops, and networking opportunities.
              </p>
              <Link href="/programs" className="inline-flex items-center font-semibold text-blue-900 hover:underline">
                Learn more
                <ArrowRight size={16} className="ml-1" aria-hidden />
              </Link>
            </div>
            <div className="rounded-2xl border border-slate-200 py-5 pl-6 pr-4 md:col-span-2">
              <div className="mb-2 flex items-center gap-2">
                <TrendingUp className="text-green-900" size={18} aria-hidden />
                <div className="text-sm text-gray-500">May 15, 2024</div>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Telecommunications Hackathon</h3>
              <p className="mb-4 leading-relaxed text-gray-600">
                Compete in our annual hackathon showcasing innovation in telecommunications technology.
              </p>
              <Link href="/programs" className="inline-flex items-center font-semibold text-blue-900 hover:underline">
                Learn more
                <ArrowRight size={16} className="ml-1" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gradient-to-br from-blue-950 via-blue-900 to-slate-950 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">Ready to grow with NUTELS?</h2>
          <p className="mx-auto mb-10 max-w-2xl text-xl leading-relaxed text-blue-100">
            Join the union or reserve your seat for the final-year webinar — both are a few clicks away.
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/webinar"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-8 py-3 font-semibold text-slate-950 shadow-lg transition hover:bg-emerald-400"
            >
              Webinar registration
              <ArrowRight size={18} aria-hidden />
            </Link>
            <a
              href={MEMBERSHIP_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-8 py-3 font-semibold text-blue-950 transition hover:bg-blue-50"
            >
              Join NUTELS
              <ArrowRight size={18} aria-hidden />
            </a>
            <Link
              href="/membership"
              className="inline-flex items-center justify-center rounded-xl border-2 border-white/35 px-8 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              Membership info
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
