import { CheckCircle2 } from 'lucide-react';
import { ACADEMY_FACTS } from '../data/academyData';
import { buildWhatsAppUrl, getPathForRoute, PageRoute } from '../utils/academyLogic';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

const TRUST_GUARANTEES = [
  'Qualified Physicians & Nurse Educators',
  'Hands-On Clinical Simulation Suites',
  'City & Guilds (UK) & CTEVT Pathways',
  'Trusted Training Across Kathmandu',
];

export function Footer({ onNavigate }: FooterProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, route: PageRoute) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="no-print bg-[#0F3119] text-white border-t border-[#164424]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 space-y-8">
        {/* 4-Column Structured Directory */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-8 border-b border-white/15">
          <div className="sm:col-span-2 lg:col-span-4 space-y-3">
            <a
              href="/"
              onClick={(e) => handleLink(e, 'home')}
              className="inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded"
            >
              <div className="h-10 w-10 rounded-lg bg-white p-1 flex items-center justify-center shrink-0">
                <img
                  src={ACADEMY_FACTS.logoPath}
                  alt="Enlight Academy Pvt. Ltd. logo"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="font-editorial text-base font-semibold text-white">
                  {ACADEMY_FACTS.legalName}
                </p>
                <p className="text-xs text-white/75">{ACADEMY_FACTS.location}</p>
              </div>
            </a>
            <p className="text-sm text-white/80 leading-relaxed max-w-sm">
              {ACADEMY_FACTS.tagline} Approved City &amp; Guilds (UK) Health and Social Care training centre and CTEVT-affiliated academic institute.
            </p>
          </div>

          <div className="lg:col-span-2 space-y-2.5 text-sm">
            <p className="text-xs font-semibold text-[#BFEFD0]">Quick Links</p>
            <ul className="space-y-2 text-xs text-white/80">
              <li>
                <a href={getPathForRoute('home')} onClick={(e) => handleLink(e, 'home')} className="hover:text-white hover:underline">
                  Home
                </a>
              </li>
              <li>
                <a href={getPathForRoute('programs')} onClick={(e) => handleLink(e, 'programs')} className="hover:text-white hover:underline">
                  Programs Catalogue
                </a>
              </li>
              <li>
                <a href={getPathForRoute('licensure')} onClick={(e) => handleLink(e, 'licensure')} className="hover:text-white hover:underline">
                  Global Licensure
                </a>
              </li>
              <li>
                <a href={getPathForRoute('simulation')} onClick={(e) => handleLink(e, 'simulation')} className="hover:text-white hover:underline">
                  Simulation Center
                </a>
              </li>
              <li>
                <a href={getPathForRoute('faculty')} onClick={(e) => handleLink(e, 'faculty')} className="hover:text-white hover:underline">
                  Faculty &amp; Standards
                </a>
              </li>
              <li>
                <a href={getPathForRoute('admissions')} onClick={(e) => handleLink(e, 'admissions')} className="hover:text-white hover:underline">
                  Admissions &amp; FAQ
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-2.5 text-sm">
            <p className="text-xs font-semibold text-[#BFEFD0]">Clinical &amp; Caregiver Tracks</p>
            <ul className="space-y-2 text-xs text-white/80">
              <li>AHA / Non-AHA BLS &amp; ACLS</li>
              <li>Phlebotomy, IV &amp; Wound Suturing</li>
              <li>Critical Care &amp; Ventilator Lab</li>
              <li>Dialysis &amp; OT Assistance</li>
              <li>City &amp; Guilds (UK) Caregiver</li>
              <li>Autism, Dementia &amp; Doula Care</li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-2.5 text-sm">
            <p className="text-xs font-semibold text-[#BFEFD0]">Admissions &amp; Counselling</p>
            <ul className="space-y-2 text-xs text-white/80">
              <li>{ACADEMY_FACTS.hours}</li>
              <li>{ACADEMY_FACTS.email}</li>
              <li className="tabular-nums">{ACADEMY_FACTS.phone}</li>
              <li className="tabular-nums">
                <a
                  href={buildWhatsAppUrl(
                    ACADEMY_FACTS.whatsappNumber,
                    'Hello Enlight Academy, I would like admissions details.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#BFEFD0] hover:text-white hover:underline"
                >
                  WhatsApp: {ACADEMY_FACTS.whatsappIntl}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* 4 Institutional Guarantees Row (Inspired by NurseTech Check Strip) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pb-6 border-b border-white/15">
          {TRUST_GUARANTEES.map((item) => (
            <div key={item} className="flex items-center gap-2 text-xs text-white/90">
              <CheckCircle2 className="h-4 w-4 text-[#A7E3B8] shrink-0" aria-hidden="true" />
              <span>{item}</span>
            </div>
          ))}
        </div>

        <div className="pb-16 lg:pb-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/75">
          <p>© {new Date().getFullYear()} {ACADEMY_FACTS.legalName} All rights reserved.</p>
          <p>Live Classes · Online Courses · Mock Tests · Clinical Simulation</p>
        </div>
      </div>
    </footer>
  );
}
