import { useState } from 'react';
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Compass,
  GraduationCap,
  HeartHandshake,
  HeartPulse,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import { ACADEMY_FACTS, COURSE_PROGRAMS, CourseProgram } from '../data/academyData';
import { AcademyPhoto } from './AcademyPhoto';

interface HeroSectionProps {
  onBrowsePrograms: () => void;
  onOpenApply: () => void;
  onSelectProgram: (program: CourseProgram) => void;
  onApplyProgramId: (programId: string) => void;
}

type SpotlightKey = 'acls' | 'bls' | 'caregiver' | 'critical-care';

interface SpotlightTrack {
  key: SpotlightKey;
  tabLabel: string;
  code: string;
  title: string;
  subtitle: string;
  duration: string;
  pathway: string;
  imageSrc: string;
  imageAlt: string;
  imageAspect: string;
  imagePosition?: string;
  highlights: string[];
  programId: string;
}

const SPOTLIGHT_TRACKS: SpotlightTrack[] = [
  {
    key: 'acls',
    tabLabel: 'ACLS',
    code: 'EA-EMG-102 · Advanced Resuscitation',
    title: 'Advanced Cardiovascular Life Support (ACLS)',
    subtitle:
      'Megacode team resuscitation, 12-lead arrhythmia recognition, airway management, and post-cardiac arrest care.',
    duration: '3 – 5 Days Simulation',
    pathway: 'AHA & Non-AHA Provider Tracks',
    imageSrc: '/assets/aistudio/image_2775743c.png',
    imageAlt:
      'Enlight Academy clinical team performing ACLS chest compressions and bag-mask airway resuscitation on simulation manikin',
    imageAspect: 'aspect-video',
    imagePosition: 'object-[50%_18%]',
    highlights: [
      'Bradycardia, Tachycardia & Cardiac Arrest Algorithms',
      'Synchronized Cardioversion & Defibrillation Drills',
      'Closed-Loop Resuscitation Team Debriefing',
    ],
    programId: 'aha-non-aha-bls-acls',
  },
  {
    key: 'bls',
    tabLabel: 'BLS',
    code: 'EA-EMG-102 · Core Resuscitation',
    title: 'Basic Life Support (BLS) & AED Training',
    subtitle:
      'High-quality adult, child, and infant chest compressions, bag-mask ventilation, AED deployment, and choking rescue.',
    duration: '1 – 2 Days Hands-On',
    pathway: 'Healthcare Providers & Responders',
    imageSrc: '/src/assets/images/acls_bls_simulation_lab_1794907974608.jpg',
    imageAlt:
      'Healthcare trainees performing hands-on Basic Life Support CPR and bag-mask ventilation drills in simulation lab',
    imageAspect: 'aspect-video',
    highlights: [
      'Compression Depth, Recoil & Ratio Feedback Manikins',
      'Single-Rescuer & Two-Rescuer Team CPR Flows',
      'Rapid AED Rhythm Analysis & Safe Shock Delivery',
    ],
    programId: 'aha-non-aha-bls-acls',
  },
  {
    key: 'caregiver',
    tabLabel: 'Caregiver',
    code: 'EA-CG-301 · City & Guilds (UK) & CTEVT',
    title: 'Caregiver Training & Level 2 Age Care Diploma',
    subtitle:
      'Internationally recognised UK Health & Social Care qualification alongside practical CTEVT-aligned caregiver competencies.',
    duration: '16 Weeks + Portfolio',
    pathway: 'City & Guilds (UK) Level 2 Approved',
    imageSrc: '/src/assets/images/caregiver_age_care_training_1794907975944.jpg',
    imageAlt:
      'City and Guilds UK Caregiver trainees checking vital signs and providing bedside age care under instructor supervision',
    imageAspect: 'aspect-video',
    highlights: [
      'Safe Manual Handling, Mobility & Fall Prevention',
      'Dementia Support, Nutrition & Safeguarding Standards',
      'Global Readiness for UK, Europe & Japan Care Roles',
    ],
    programId: 'city-guilds-caregiver',
  },
  {
    key: 'critical-care',
    tabLabel: 'Critical Care',
    code: 'EA-NUR-101 · ICU & Critical Care',
    title: 'Critical Care & ICU Nursing Training',
    subtitle:
      'Intensive bedside ICU competencies in hemodynamic monitoring, mechanical ventilation, ABG interpretation, and sepsis care.',
    duration: '8 Weeks Intensive',
    pathway: 'PCL / B.Sc. / BNS Registered Nurses',
    imageSrc: '/src/assets/images/icu_ventilator_clinical_lab_1794907975520.jpg',
    imageAlt:
      'Critical Care nurse educator demonstrating ICU mechanical ventilator waveforms and bedside monitoring in simulation lab',
    imageAspect: 'aspect-video',
    imagePosition: 'object-[50%_22%]',
    highlights: [
      'ABG Interpretation & Acid-Base Clinical Drills',
      'Invasive & Non-Invasive Ventilator Management',
      'Hemodynamic Monitoring & OSCE Station Mastery',
    ],
    programId: 'critical-care-nurse-training',
  },
];

export function HeroSection({
  onBrowsePrograms,
  onOpenApply,
  onSelectProgram,
  onApplyProgramId,
}: HeroSectionProps) {
  const [activeSpotlight, setActiveSpotlight] = useState<SpotlightKey>('acls');
  const currentTrack =
    SPOTLIGHT_TRACKS.find((item) => item.key === activeSpotlight) ?? SPOTLIGHT_TRACKS[0];
  const linkedProgram = COURSE_PROGRAMS.find((p) => p.id === currentTrack.programId);

  return (
    <section id="top" className="relative bg-[#0F3119] border-b border-[#DCE3DE] overflow-hidden">
      {/* Full-Bleed Nurse Educator Clinical Simulation Backdrop + Directional Contrast Scrim */}
      <div className="relative">
        <img
          src="/src/assets/images/hero_nurse_clinical_instructor_1795334090435.jpg"
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-[68%_22%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B2414]/95 via-[#0F3119]/88 to-[#0B2414]/72"
        />

        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 py-7 lg:py-9">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-stretch">
            {/* Left Column: High-Impact Nurse-Led Editorial Proposition */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-6 text-white">
              <div className="space-y-4">
                <p className="text-xs font-medium tracking-wide text-[#BFEFD0]">
                  Build Skills · Lead Clinical Care · {ACADEMY_FACTS.location} · City &amp; Guilds (UK) Approved
                </p>

                <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.2rem] font-semibold tracking-tight leading-[1.12] text-white text-balance max-w-2xl">
                  Quality Care &amp; Competent Skills,{' '}
                  <span className="text-[#A7E3B8]">Led by Nurses &amp; Clinicians</span>
                </h1>

                <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-xl">
                  Nepal’s clinical simulation and licensure preparation academy for{' '}
                  <strong className="font-semibold text-white">AHA/Non-AHA ACLS &amp; BLS</strong>,{' '}
                  <strong className="font-semibold text-white">Hands-On Clinical Nursing Skills</strong>,{' '}
                  <strong className="font-semibold text-white">City &amp; Guilds Caregiver</strong>, and global exams.
                </p>
              </div>

              <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => onApplyProgramId('aha-non-aha-bls-acls')}
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#0F3119] bg-[#A7E3B8] hover:bg-white rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span>Enrol in Flagship Cohort</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={onBrowsePrograms}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/30 rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    View All {COURSE_PROGRAMS.length} Courses
                  </button>
                </div>

                <div className="pt-4 border-t border-white/20 grid grid-cols-1 sm:flex sm:flex-wrap sm:items-center gap-x-2.5 gap-y-1.5 text-xs text-white/85">
                  <span>AHA / Non-AHA ACLS &amp; BLS</span>
                  <span className="hidden sm:inline text-white/40" aria-hidden="true">·</span>
                  <span>Phlebotomy, IV &amp; Suturing Labs</span>
                  <span className="hidden sm:inline text-white/40" aria-hidden="true">·</span>
                  <span>City &amp; Guilds &amp; CTEVT Caregiver</span>
                  <span className="hidden sm:inline text-white/40" aria-hidden="true">·</span>
                  <span>NNC, NCLEX-RN &amp; OSCE</span>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Flagship Cohorts 2026 Showcase Card */}
            <div className="lg:col-span-5 flex">
              <div className="w-full bg-white border border-[#DCE3DE] rounded-xl p-5 flex flex-col justify-between gap-3 text-[#102018]">
                {/* Institutional Seal + Track Switcher */}
                <div className="space-y-2.5 pb-2.5 border-b border-[#DCE3DE]">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="h-11 w-11 rounded-lg bg-[#F7F9F7] border border-[#DCE3DE] p-1 flex items-center justify-center shrink-0">
                        <img
                          src={ACADEMY_FACTS.logoPath}
                          alt="Official seal of Enlight Academy Pvt. Ltd."
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="font-editorial text-sm font-semibold text-[#102018] truncate">
                          Flagship Cohorts 2026
                        </p>
                        <p className="text-xs text-[#4A5D52]">
                          Preview simulation &amp; modules
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Segmented Switcher for ACLS / BLS / Caregiver / Critical Care */}
                  <div
                    role="tablist"
                    aria-label="Featured ACLS, BLS, Caregiver and Critical Care tracks"
                    className="flex items-center gap-1 p-1 bg-[#F7F9F7] border border-[#DCE3DE] rounded-lg"
                  >
                    {SPOTLIGHT_TRACKS.map((track) => {
                      const isSelected = track.key === activeSpotlight;
                      return (
                        <button
                          key={track.key}
                          type="button"
                          role="tab"
                          aria-selected={isSelected}
                          onClick={() => setActiveSpotlight(track.key)}
                          className={`flex-auto py-2 px-2 text-[11px] sm:text-xs font-semibold rounded-md cursor-pointer whitespace-nowrap shrink-0 text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164424] ${
                            isSelected
                              ? 'bg-[#164424] text-white'
                              : 'text-[#3E4F45] hover:text-[#102018] hover:bg-white'
                          }`}
                        >
                          {track.tabLabel}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Active Track Preview Panel */}
                <div
                  role="tabpanel"
                  aria-label={`${currentTrack.title} summary`}
                  className="space-y-3 flex-1 flex flex-col justify-between"
                >
                  <div className="space-y-2.5">
                    <AcademyPhoto
                      src={currentTrack.imageSrc}
                      alt={currentTrack.imageAlt}
                      aspectClass="aspect-[16/8.5]"
                      objectPositionClass={currentTrack.imagePosition ?? 'object-[50%_26%]'}
                    />

                    <div className="flex items-center justify-between gap-2 text-xs pt-1">
                      <span className="font-mono text-[#0E5A5A]">{currentTrack.code}</span>
                      {currentTrack.key === 'acls' && (
                        <Activity className="h-4 w-4 text-[#164424] shrink-0" aria-hidden="true" />
                      )}
                      {currentTrack.key === 'bls' && (
                        <HeartPulse className="h-4 w-4 text-[#164424] shrink-0" aria-hidden="true" />
                      )}
                      {currentTrack.key === 'caregiver' && (
                        <HeartHandshake className="h-4 w-4 text-[#164424] shrink-0" aria-hidden="true" />
                      )}
                      {currentTrack.key === 'critical-care' && (
                        <Stethoscope className="h-4 w-4 text-[#164424] shrink-0" aria-hidden="true" />
                      )}
                    </div>

                    <h2 className="font-editorial text-xl font-semibold text-[#102018] leading-snug">
                      {currentTrack.title}
                    </h2>

                    <p className="text-xs sm:text-sm text-[#3E4F45] leading-relaxed">
                      {currentTrack.subtitle}
                    </p>

                    <ul className="space-y-1.5 pt-1 text-xs text-[#102018]">
                      {currentTrack.highlights.map((item) => (
                        <li key={item}>· {item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-[#DCE3DE] space-y-2.5">
                    <div className="flex items-baseline justify-between gap-2 text-xs">
                      <span className="text-[#56695E]">{currentTrack.pathway}</span>
                      <span className="font-mono font-medium text-[#102018] tabular-nums">
                        {currentTrack.duration}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      {linkedProgram && (
                        <button
                          type="button"
                          onClick={() => onSelectProgram(linkedProgram)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#164424] hover:underline cursor-pointer"
                        >
                          <span>View Full Syllabus</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onApplyProgramId(currentTrack.programId)}
                        className="px-4 py-2 text-xs font-semibold text-white bg-[#164424] hover:bg-[#0F3119] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Apply for {currentTrack.tabLabel}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Column Institutional Proof & Operational Strip directly below Hero Split */}
      <div className="bg-[#F7F9F7] border-t border-[#DCE3DE] text-[#102018]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-start gap-3">
            <HeartPulse className="h-5 w-5 text-[#164424] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-[#102018]">Clinical Skills &amp; Life Support</p>
              <p className="text-xs text-[#4A5D52] mt-0.5 leading-relaxed">
                AHA/Non-AHA BLS &amp; ACLS, IV cannulation, airway intubation, suturing, and ICU drills.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <ShieldCheck className="h-5 w-5 text-[#164424] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-[#102018]">City &amp; Guilds &amp; CTEVT Caregiver</p>
              <p className="text-xs text-[#4A5D52] mt-0.5 leading-relaxed">
                Level 2 Age Care, Dementia, 390-hr Autism Caregiver, and Postpartum Doula tracks.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <GraduationCap className="h-5 w-5 text-[#164424] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-[#102018]">4-Station Simulation Suites</p>
              <p className="text-xs text-[#4A5D52] mt-0.5 leading-relaxed">
                Dedicated clinical skills, emergency code, maternal-newborn, and 10-station OSCE rooms.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Compass className="h-5 w-5 text-[#164424] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-[#102018] tabular-nums">
                9,800+ Learner Community
              </p>
              <p className="text-xs text-[#4A5D52] mt-0.5 leading-relaxed">
                Live classes, online courses &amp; mock tests;{' '}
                <button
                  type="button"
                  onClick={onOpenApply}
                  className="font-medium text-[#164424] hover:underline cursor-pointer"
                >
                  book counselling
                </button>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
