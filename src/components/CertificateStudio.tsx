import { useEffect, useRef, useState } from 'react';
import { Award, Download, Printer, RotateCcw } from 'lucide-react';
import { ACADEMY_FACTS, COURSE_PROGRAMS } from '../data/academyData';
import {
  A4_PRINT_SPEC,
  buildCertificateHtmlDocument,
  CertificateDraft,
  DEFAULT_CERTIFICATE_DRAFT,
  formatCertificateParticipantName,
  formatCertificateTrainingName,
  sanitizeCertificateFilename,
} from '../utils/academyLogic';

const CERT_CANVAS_WIDTH = A4_PRINT_SPEC.canvasWidthPx;
const CERT_CANVAS_HEIGHT = A4_PRINT_SPEC.canvasHeightPx;

const TRAINING_PRESETS: string[] = [
  'INFECTION PREVENTION TRAINING',
  ...COURSE_PROGRAMS.map((p) => p.title.toUpperCase()),
];

export function CertificateStudio() {
  const [draft, setDraft] = useState<CertificateDraft>(DEFAULT_CERTIFICATE_DRAFT);
  const [previewScale, setPreviewScale] = useState<number>(0.55);

  const previewHostRef = useRef<HTMLDivElement | null>(null);
  const participantInputRef = useRef<HTMLInputElement | null>(null);
  const trainingInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const host = previewHostRef.current;
    if (!host) return;

    const updateScale = () => {
      const availableWidth = Math.max(260, host.clientWidth - 40);
      setPreviewScale(Math.min(0.64, availableWidth / CERT_CANVAS_WIDTH));
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(host);
    return () => observer.disconnect();
  }, []);

  const updateField = <K extends keyof CertificateDraft>(key: K, value: CertificateDraft[K]) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
  };

  const handleReset = () => {
    setDraft(DEFAULT_CERTIFICATE_DRAFT);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadHtml = () => {
    const logoUrl = `${window.location.origin}${ACADEMY_FACTS.logoPath}`;
    const html = buildCertificateHtmlDocument(draft, logoUrl);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = sanitizeCertificateFilename(draft.participantName);
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
  };

  const focusField = (ref: React.RefObject<HTMLInputElement | null>) => {
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      ref.current.focus();
      ref.current.select();
    }
  };

  const displayParticipant = formatCertificateParticipantName(draft.participantName);
  const displayTraining = formatCertificateTrainingName(draft.trainingName);
  const displayRef = draft.refNo.trim() || 'XXX/2026';
  const displayReg = draft.regNo.trim() || 'XXXXXX/XXX/XXX';
  const displayVenue = draft.venue.trim() || 'Kathmandu Training Hall';
  const displaySchedule = draft.scheduleNote.trim() || 'held over 2 days on Mangsir 17 & 18';
  const displayInstructor = (draft.instructorName.trim() || 'INSTRUCTOR NAME').toUpperCase();
  const displaySignature = draft.instructorSignature.trim() || 'Signature';
  const displayDate = draft.completionDate.trim() || 'YYYY-MM-DD';

  const scaledHeight = Math.round(CERT_CANVAS_HEIGHT * previewScale);
  const scaledWidth = Math.round(CERT_CANVAS_WIDTH * previewScale);

  return (
    <section className="certificate-studio-section py-12 lg:py-16 bg-white border-b border-[#DCE3DE]">
      <div className="certificate-studio-grid max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Live Participant & Training Details Editor */}
        <div className="no-print lg:col-span-5 bg-[#F7F9F7] border border-[#DCE3DE] rounded-xl p-6 space-y-6">
          <div className="space-y-1.5 pb-4 border-b border-[#DCE3DE]">
            <p className="text-xs font-medium text-[#0E5A5A] flex items-center gap-1.5">
              <Award className="h-3.5 w-3.5 text-[#164424]" aria-hidden="true" />
              <span>Official Completion Template · Print-Ready A4</span>
            </p>
            <h2 className="font-editorial text-2xl font-semibold text-[#102018]">
              Edit Participant &amp; Training Name
            </h2>
            <p className="text-xs text-[#4A5D52] leading-relaxed">
              Update the participant full name, training programme title, or date below. Changes appear immediately on the certificate preview.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handlePrint();
            }}
            className="space-y-4"
          >
            {/* Primary Editable Fields Requested */}
            <div>
              <label
                htmlFor="cert-participant-name"
                className="block text-xs font-semibold text-[#102018] mb-1.5"
              >
                Participant Full Name *
              </label>
              <input
                ref={participantInputRef}
                id="cert-participant-name"
                type="text"
                value={draft.participantName}
                onChange={(e) => updateField('participantName', e.target.value)}
                placeholder="e.g. Sita Sharma"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DCE3DE] rounded-md text-[#102018] focus:border-[#164424] focus:outline-none"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="cert-training-name"
                className="block text-xs font-semibold text-[#102018]"
              >
                Name of the Training *
              </label>
              <input
                ref={trainingInputRef}
                id="cert-training-name"
                type="text"
                value={draft.trainingName}
                onChange={(e) => updateField('trainingName', e.target.value)}
                placeholder="e.g. INFECTION PREVENTION TRAINING"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DCE3DE] rounded-md text-[#102018] focus:border-[#164424] focus:outline-none"
              />
              <div>
                <label
                  htmlFor="cert-training-preset"
                  className="block text-[11px] font-medium text-[#4A5D52] mb-1"
                >
                  Or quick-select an Enlight Academy course:
                </label>
                <select
                  id="cert-training-preset"
                  value={
                    TRAINING_PRESETS.includes(draft.trainingName.trim().toUpperCase())
                      ? draft.trainingName.trim().toUpperCase()
                      : ''
                  }
                  onChange={(e) => {
                    if (e.target.value) {
                      updateField('trainingName', e.target.value);
                    }
                  }}
                  className="w-full px-3 py-2 text-xs bg-white border border-[#DCE3DE] rounded-md text-[#3E4F45] focus:border-[#164424] focus:outline-none"
                >
                  <option value="">Choose a preset training title...</option>
                  {TRAINING_PRESETS.map((title) => (
                    <option key={title} value={title}>
                      {title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Supporting Template Details */}
            <div className="pt-3 border-t border-[#DCE3DE] grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="cert-ref-no"
                  className="block text-xs font-medium text-[#3E4F45] mb-1"
                >
                  Ref. No.
                </label>
                <input
                  id="cert-ref-no"
                  type="text"
                  value={draft.refNo}
                  onChange={(e) => updateField('refNo', e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white border border-[#DCE3DE] rounded-md text-[#102018] font-mono focus:border-[#164424] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="cert-reg-no"
                  className="block text-xs font-medium text-[#3E4F45] mb-1"
                >
                  Reg. No.
                </label>
                <input
                  id="cert-reg-no"
                  type="text"
                  value={draft.regNo}
                  onChange={(e) => updateField('regNo', e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white border border-[#DCE3DE] rounded-md text-[#102018] font-mono focus:border-[#164424] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="cert-venue"
                  className="block text-xs font-medium text-[#3E4F45] mb-1"
                >
                  Venue
                </label>
                <input
                  id="cert-venue"
                  type="text"
                  value={draft.venue}
                  onChange={(e) => updateField('venue', e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white border border-[#DCE3DE] rounded-md text-[#102018] focus:border-[#164424] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="cert-date"
                  className="block text-xs font-medium text-[#3E4F45] mb-1"
                >
                  Date of Completion
                </label>
                <input
                  id="cert-date"
                  type="date"
                  value={draft.completionDate}
                  onChange={(e) => updateField('completionDate', e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white border border-[#DCE3DE] rounded-md text-[#102018] font-mono focus:border-[#164424] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="cert-schedule"
                className="block text-xs font-medium text-[#3E4F45] mb-1"
              >
                Duration &amp; Dates Note
              </label>
              <input
                id="cert-schedule"
                type="text"
                value={draft.scheduleNote}
                onChange={(e) => updateField('scheduleNote', e.target.value)}
                className="w-full px-3 py-2 text-xs bg-white border border-[#DCE3DE] rounded-md text-[#102018] focus:border-[#164424] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="cert-instructor"
                  className="block text-xs font-medium text-[#3E4F45] mb-1"
                >
                  Training Instructor Name
                </label>
                <input
                  id="cert-instructor"
                  type="text"
                  value={draft.instructorName}
                  onChange={(e) => updateField('instructorName', e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white border border-[#DCE3DE] rounded-md text-[#102018] focus:border-[#164424] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="cert-signature"
                  className="block text-xs font-medium text-[#3E4F45] mb-1"
                >
                  Instructor Signature Text
                </label>
                <input
                  id="cert-signature"
                  type="text"
                  value={draft.instructorSignature}
                  onChange={(e) => updateField('instructorSignature', e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white border border-[#DCE3DE] rounded-md text-[#102018] focus:border-[#164424] focus:outline-none"
                />
              </div>
            </div>

            <div className="pt-3 border-t border-[#DCE3DE] flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#164424] hover:bg-[#0F3119] rounded-md transition-colors cursor-pointer"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                <span>Print A4 / Save PDF</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadHtml}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#102018] bg-white hover:bg-[#F7F9F7] border border-[#DCE3DE] hover:border-[#164424] rounded-md transition-colors cursor-pointer"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download HTML</span>
              </button>
              <button
                type="button"
                onClick={handleReset}
                aria-label="Reset certificate fields to template defaults"
                className="inline-flex items-center gap-1.5 px-3 py-2.5 text-xs font-medium text-[#4A5D52] hover:text-[#102018] cursor-pointer ml-auto"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>
          </form>
        </div>

        {/* Right Column: Live Scaled Portrait Certificate Preview */}
        <div className="certificate-preview-column lg:col-span-7 space-y-3">
          <div className="no-print flex items-center justify-between text-xs text-[#4A5D52]">
            <span>Live A4 Certificate Preview (click participant or training name to edit)</span>
            <span className="font-mono tabular-nums">A4 Portrait · 210 × 297 mm</span>
          </div>

          <div
            ref={previewHostRef}
            className="certificate-print-wrapper w-full bg-[#F7F9F7] border border-[#DCE3DE] rounded-xl p-3 sm:p-5 flex justify-center overflow-hidden"
          >
            <div
              style={{
                width: `${scaledWidth}px`,
                height: `${scaledHeight}px`,
              }}
              className="certificate-print-stage relative shrink-0 shadow-sm"
            >
              <div
                data-testid="certificate-preview-canvas"
                style={{
                  width: `${CERT_CANVAS_WIDTH}px`,
                  height: `${CERT_CANVAS_HEIGHT}px`,
                  transform: `scale(${previewScale})`,
                  transformOrigin: 'top left',
                  fontFamily: "'Mukta', sans-serif",
                }}
                className="certificate-print-sheet relative overflow-hidden bg-white box-border select-none"
              >
                {/* Top-Left Corner Triangles */}
                <svg
                  width="300"
                  height="300"
                  viewBox="0 0 320 320"
                  style={{ position: 'absolute', top: '18px', left: '18px' }}
                  aria-hidden="true"
                >
                  <polygon points="0,0 320,0 0,320" fill="#123A22" />
                  <polygon points="0,0 230,0 0,230" fill="#7FA9D6" />
                </svg>

                {/* Bottom-Right Corner Triangles */}
                <svg
                  width="300"
                  height="300"
                  viewBox="0 0 320 320"
                  style={{ position: 'absolute', bottom: '18px', right: '18px' }}
                  aria-hidden="true"
                >
                  <polygon points="320,320 0,320 320,0" fill="#123A22" />
                  <polygon points="320,320 90,320 320,90" fill="#7FA9D6" />
                </svg>

                {/* Crisp Green Inset Frame */}
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: '18px',
                    border: '2px solid #123A22',
                    pointerEvents: 'none',
                    zIndex: 10,
                  }}
                />

                {/* Top-Right Accent Squares */}
                <div
                  style={{
                    position: 'absolute',
                    top: '48px',
                    right: '60px',
                    display: 'flex',
                    gap: '8px',
                  }}
                  aria-hidden="true"
                >
                  <div style={{ width: '22px', height: '22px', background: '#123A22' }} />
                  <div style={{ width: '22px', height: '22px', background: '#123A22' }} />
                  <div style={{ width: '22px', height: '22px', background: '#7FA9D6' }} />
                </div>

                {/* Ref & Reg Numbers */}
                <div
                  style={{
                    position: 'absolute',
                    top: '96px',
                    left: '335px',
                    fontWeight: 700,
                    fontSize: '20px',
                    color: '#123A22',
                  }}
                >
                  REF.NO. {displayRef}
                </div>

                <div
                  style={{
                    position: 'absolute',
                    top: '94px',
                    right: '60px',
                    width: '320px',
                    textAlign: 'center',
                    fontWeight: 500,
                    fontSize: '16px',
                    color: '#123A22',
                    borderTop: '1px solid #123A22',
                    paddingTop: '8px',
                  }}
                >
                  REG.NO. {displayReg}
                </div>

                {/* Academy Emblem Medallion */}
                <div
                  style={{
                    position: 'absolute',
                    top: '176px',
                    left: 0,
                    width: '1050px',
                    textAlign: 'center',
                  }}
                >
                  <div
                    style={{
                      width: '112px',
                      height: '108px',
                      margin: '0 auto',
                      borderRadius: '50%',
                      background: '#FFFFFF',
                      boxShadow: '0 6px 16px rgba(0,0,0,0.15)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <img
                      src={ACADEMY_FACTS.logoPath}
                      alt="Enlight Academy logo"
                      style={{ width: '86px', height: '82px', objectFit: 'contain' }}
                    />
                  </div>
                </div>

                {/* Title */}
                <div
                  style={{
                    position: 'absolute',
                    top: '322px',
                    left: 0,
                    width: '1050px',
                    textAlign: 'center',
                    fontFamily: "'Playfair Display', serif",
                    fontWeight: 700,
                    fontSize: '54px',
                    color: '#123A22',
                    letterSpacing: '1px',
                  }}
                >
                  Certificate of Completion
                </div>

                <div
                  style={{
                    position: 'absolute',
                    top: '420px',
                    left: 0,
                    width: '1050px',
                    textAlign: 'center',
                    fontWeight: 500,
                    fontSize: '24px',
                    color: '#2C2C2C',
                  }}
                >
                  This certificate is hereby bestowed upon
                </div>

                {/* Editable Participant Name */}
                <button
                  type="button"
                  onClick={() => focusField(participantInputRef)}
                  title="Click to edit participant name"
                  data-testid="cert-preview-participant"
                  style={{
                    position: 'absolute',
                    top: '470px',
                    left: '135px',
                    width: '780px',
                    textAlign: 'center',
                    fontFamily: "'Playfair Display', serif",
                    fontWeight: 700,
                    fontSize: '46px',
                    color: '#123A22',
                    borderBottom: '2px solid #CFCFCF',
                    paddingBottom: '14px',
                    background: 'transparent',
                    cursor: 'pointer',
                  }}
                  className="certificate-interactive-target hover:bg-[#123A22]/5 rounded transition-colors"
                >
                  {displayParticipant}
                </button>

                {/* Body Citation with Editable Training Name */}
                <div
                  style={{
                    position: 'absolute',
                    top: '585px',
                    left: '125px',
                    width: '800px',
                    textAlign: 'center',
                    fontWeight: 500,
                    fontSize: '24px',
                    lineHeight: 1.6,
                    color: '#2C2C2C',
                  }}
                >
                  for the exceptional performance that leads to the successful completion of{' '}
                  <button
                    type="button"
                    onClick={() => focusField(trainingInputRef)}
                    title="Click to edit training name"
                    data-testid="cert-preview-training"
                    style={{
                      fontWeight: 800,
                      color: '#123A22',
                      background: 'transparent',
                      cursor: 'pointer',
                      textDecoration: 'underline',
                      textDecorationColor: 'rgba(18, 58, 34, 0.25)',
                      textUnderlineOffset: '5px',
                    }}
                    className="certificate-interactive-target hover:bg-[#123A22]/5 rounded px-1 transition-colors inline"
                  >
                    {displayTraining}
                  </button>{' '}
                  conducted at <span style={{ fontWeight: 700 }}>{displayVenue}</span>, Kathmandu,
                  Nepal by Enlight Academy, {displaySchedule}.
                </div>

                <div
                  style={{
                    position: 'absolute',
                    top: '970px',
                    left: 0,
                    width: '1050px',
                    textAlign: 'center',
                    fontWeight: 500,
                    fontSize: '22px',
                    color: '#2C2C2C',
                  }}
                >
                  This certificate is awarded by :
                </div>

                {/* Signatory 1: Managing Director */}
                <div
                  style={{
                    position: 'absolute',
                    top: '1050px',
                    left: '150px',
                    width: '320px',
                    textAlign: 'center',
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontStyle: 'italic',
                      fontSize: '36px',
                      color: '#123A22',
                    }}
                  >
                    Sahara
                  </div>
                  <div
                    style={{
                      borderTop: '2px solid #123A22',
                      marginTop: '8px',
                      paddingTop: '10px',
                      fontWeight: 800,
                      fontSize: '20px',
                      color: '#123A22',
                      letterSpacing: '1px',
                    }}
                  >
                    MRS. SAHARA ACHARYA
                  </div>
                  <div style={{ fontWeight: 500, fontSize: '19px', color: '#2C2C2C' }}>
                    Managing Director
                  </div>
                </div>

                {/* Signatory 2: Editable Training Instructor */}
                <div
                  style={{
                    position: 'absolute',
                    top: '1050px',
                    right: '150px',
                    width: '320px',
                    textAlign: 'center',
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontStyle: 'italic',
                      fontSize: '36px',
                      color: '#123A22',
                    }}
                  >
                    {displaySignature}
                  </div>
                  <div
                    style={{
                      borderTop: '2px solid #123A22',
                      marginTop: '8px',
                      paddingTop: '10px',
                      fontWeight: 800,
                      fontSize: '20px',
                      color: '#123A22',
                      letterSpacing: '1px',
                    }}
                  >
                    {displayInstructor}
                  </div>
                  <div style={{ fontWeight: 500, fontSize: '19px', color: '#2C2C2C' }}>
                    Training Instructor
                  </div>
                </div>

                {/* Date of Completion */}
                <div
                  style={{
                    position: 'absolute',
                    top: '1232px',
                    left: 0,
                    width: '1050px',
                    textAlign: 'center',
                  }}
                >
                  <div
                    style={{
                      display: 'inline-block',
                      borderBottom: '2px solid #123A22',
                      fontWeight: 700,
                      fontSize: '22px',
                      color: '#123A22',
                      padding: '0 10px 4px 10px',
                    }}
                  >
                    {displayDate}
                  </div>
                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: '20px',
                      color: '#2C2C2C',
                      marginTop: '6px',
                    }}
                  >
                    Date of completion
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
