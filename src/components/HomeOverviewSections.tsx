import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  HeartHandshake,
  ShieldCheck,
} from 'lucide-react';
import {
  ACADEMY_FACTS,
  COURSE_PROGRAMS,
  CourseProgram,
} from '../data/academyData';
import { PageRoute } from '../utils/academyLogic';
import { AcademyPhoto } from './AcademyPhoto';
import { StudentTestimonials } from './StudentTestimonials';

interface HomeOverviewSectionsProps {
  onNavigate: (route: PageRoute) => void;
  onSelectProgram: (program: CourseProgram) => void;
  onApplyProgramId: (programId: string) => void;
}

const CLINICAL_SKILL_PREVIEW: {
  programId: string;
  imageSrc: string;
  imageAlt: string;
  imagePosition?: string;
}[] = [
  {
    programId: 'phlebotomy-iv-cannulation',
    imageSrc: '/src/assets/images/clinical_skills_iv_suturing_lab_1795334090767.jpg',
    imageAlt: 'Nursing trainees practicing peripheral IV cannulation and phlebotomy on simulation arms',
    imagePosition: 'object-[50%_28%]',
  },
  {
    programId: 'aha-non-aha-bls-acls',
    imageSrc: '/assets/aistudio/image_2775743c.png',
    imageAlt: 'Team resuscitation chest compressions and bag-mask airway practice on simulation manikin',
    imagePosition: 'object-[50%_18%]',
  },
  {
    programId: 'maternal-newborn-clinical-skills',
    imageSrc: '/src/assets/images/maternal_newborn_simulation_bay_1795334091211.jpg',
    imageAlt: 'Nursing students assessing newborn manikin and maternal vital monitor',
    imagePosition: 'object-[50%_24%]',
  },
];

const DIVISION_GATEWAYS: {
  route: PageRoute;
  index: string;
  title: string;
  summary: string;
  actionLabel: string;
}[] = [
  {
    route: 'programs',
    index: '01.',
    title: 'Programs',
    summary: `Clinical Skills, Caregiver, CTEVT short courses & fellowships (${COURSE_PROGRAMS.length} tracks).`,
    actionLabel: 'Browse Catalog',
  },
  {
    route: 'licensure',
    index: '02.',
    title: 'Licensure',
    summary: 'NNC, Next-Gen NCLEX-RN, NMC UK OSCE & Middle East Prometric mock prep.',
    actionLabel: 'Exam Blueprints',
  },
  {
    route: 'simulation',
    index: '03.',
    title: 'Simulation',
    summary: '4-Station Kathmandu suites: IV/suturing, BLS/ACLS, ICU ventilator & OSCE.',
    actionLabel: 'View Stations',
  },
  {
    route: 'faculty',
    index: '04.',
    title: 'Faculty',
    summary: 'Physicians, ICU nurse educators, UK assessors & 4-stage methodology.',
    actionLabel: 'Meet Faculty',
  },
  {
    route: 'admissions',
    index: '05.',
    title: 'Admissions',
    summary: 'Apply for upcoming intakes, view batch timings & read full admissions FAQs.',
    actionLabel: 'Apply & FAQ',
  },
];

export function HomeOverviewSections({
  onNavigate,
  onSelectProgram,
  onApplyProgramId,
}: HomeOverviewSectionsProps) {
  return (
    <>
      {/* 1. Focused Clinical Skills & Caregiver Overview */}
      <section className="py-12 bg-white border-b border-[#DCE3DE]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <p className="text-xs font-medium tracking-wide text-[#0E5A5A]">
                Practical Skills · Real-World Confidence
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold tracking-tight text-[#102018] text-balance">
                Clinical Skills &amp; Simulation Highlights
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('programs')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#164424] hover:underline cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>View All {COURSE_PROGRAMS.length} Courses</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* 3-Card Clinical Skills Preview Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CLINICAL_SKILL_PREVIEW.map((card) => {
              const prog = COURSE_PROGRAMS.find((p) => p.id === card.programId);
              if (!prog) return null;
              const shortDuration = prog.duration.replace(/\s*\(.*?\)/, '');
              return (
                <article
                  key={prog.id}
                  className="bg-[#F7F9F7] border border-[#DCE3DE] rounded-xl p-4 sm:p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3.5">
                    <AcademyPhoto
                      src={card.imageSrc}
                      alt={card.imageAlt}
                      aspectClass="aspect-[4/3]"
                      objectPositionClass={card.imagePosition ?? 'object-[50%_24%]'}
                    />

                    <div className="space-y-1.5">
                      <p className="text-xs font-mono text-[#0E5A5A] truncate">
                        {prog.code} · {shortDuration}
                      </p>
                      <h3 className="font-editorial text-lg sm:text-xl font-semibold text-[#102018] leading-snug">
                        {prog.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#3E4F45] leading-relaxed">
                        {prog.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#DCE3DE] flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectProgram(prog)}
                      aria-label={`View syllabus for ${prog.title}`}
                      className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#164424] hover:underline cursor-pointer whitespace-nowrap"
                    >
                      <span>View Syllabus</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onApplyProgramId(prog.id)}
                      aria-label={`Apply for ${prog.title}`}
                      className="px-3.5 py-1.5 text-xs font-semibold text-white bg-[#164424] hover:bg-[#0F3119] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Apply Now
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* 2-Card Compact Specialty Split: Caregiver Pathways + Simulation Suites */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="bg-[#F7F9F7] border border-[#DCE3DE] rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-xs font-mono text-[#0E5A5A] flex items-center gap-1.5">
                  <HeartHandshake className="h-3.5 w-3.5 text-[#164424] shrink-0" aria-hidden="true" />
                  <span>City &amp; Guilds (UK) &amp; CTEVT Caregiver</span>
                </p>
                <h3 className="font-editorial text-lg font-semibold text-[#102018]">
                  Caregiver, 390-Hr Autism, Dementia &amp; Doula Tracks
                </h3>
                <p className="text-xs text-[#3E4F45] leading-relaxed">
                  International Level 2 Age Care portfolios and CTEVT developmental support training.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onApplyProgramId('city-guilds-caregiver')}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#164424] hover:bg-[#0F3119] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-center"
              >
                Apply Caregiver
              </button>
            </div>

            <div className="bg-[#0F3119] text-white rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-xs font-mono text-[#BFEFD0] flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#A7E3B8] shrink-0" aria-hidden="true" />
                  <span>4 Dedicated Practice Bays · Kathmandu</span>
                </p>
                <h3 className="font-editorial text-lg font-semibold text-white">
                  Hands-On Simulation Suites &amp; Critical Care ICU Lab
                </h3>
                <p className="text-xs text-white/80 leading-relaxed">
                  Skills bay, ACLS megacode room, ICU ventilator bay &amp; 10-station OSCE suite.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('simulation')}
                className="px-4 py-2 text-xs font-semibold text-[#0F3119] bg-[#A7E3B8] hover:bg-white rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-center"
              >
                Explore Stations
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Verified Licensure Pass Stories */}
      <StudentTestimonials
        onNavigate={onNavigate}
        onApplyLicensure={() => onApplyProgramId('global-nursing-licensure')}
      />

      {/* 3. Compact 5-Division Directory & Quick Admissions CTA */}
      <section className="py-12 bg-[#F7F9F7]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="space-y-1.5">
            <p className="text-xs font-medium tracking-wide text-[#0E5A5A]">
              Explore by Division
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold tracking-tight text-[#102018]">
              Navigate Programs, Licensure, Simulation &amp; Admissions
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {DIVISION_GATEWAYS.map((item) => (
              <div
                key={item.route}
                className="bg-white border border-[#DCE3DE] hover:border-[#164424]/60 rounded-xl p-4 flex flex-col justify-between gap-4 transition-colors duration-150"
              >
                <div className="space-y-1.5">
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-xs font-medium text-[#164424] tabular-nums">
                      {item.index}
                    </span>
                    <h3 className="font-editorial text-lg font-semibold text-[#102018]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs text-[#3E4F45] leading-relaxed">{item.summary}</p>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate(item.route)}
                  className="pt-2.5 border-t border-[#EEF2EF] inline-flex items-center justify-between text-xs font-semibold text-[#164424] hover:underline cursor-pointer"
                >
                  <span>{item.actionLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>

          <div className="bg-[#164424] text-white rounded-xl p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="space-y-1.5 max-w-2xl">
              <p className="text-xs font-mono text-white/80 flex items-center gap-2">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Counselling Hours: {ACADEMY_FACTS.hours}</span>
              </p>
              <h3 className="font-editorial text-xl sm:text-2xl font-semibold leading-snug text-balance">
                Ready to Enrol in Upcoming Live Classes or Simulation Cohorts?
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('admissions')}
                className="px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#164424] bg-white hover:bg-[#F1F5F2] rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                Open Admissions &amp; FAQ
              </button>
              <button
                type="button"
                onClick={() => onNavigate('programs')}
                className="px-4 py-2.5 text-xs sm:text-sm font-semibold text-white border border-white/30 hover:bg-white/10 rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                Browse All Courses
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
