import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ACADEMY_FACTS,
  ACADEMY_FAQS,
  ACADEMIC_UPDATES,
  CLINICAL_JOURNEY_STEPS,
  COURSE_PROGRAMS,
  LICENSURE_TRACKS,
  SIMULATION_STATIONS,
} from '../data/academyData';
import {
  A4_PRINT_SPEC,
  buildCertificateHtmlDocument,
  buildWhatsAppUrl,
  countFaqsByTopic,
  countProgramsByGroup,
  countTestimonialsByExam,
  DEFAULT_CERTIFICATE_DRAFT,
  filterAcademicUpdates,
  filterFaqsByTopic,
  filterPrograms,
  filterTestimonialsByExam,
  formatCertificateParticipantName,
  formatCertificateTrainingName,
  generateBotReply,
  generateReferenceCode,
  getPathForRoute,
  parseRouteFromLocation,
  sanitizeCertificateFilename,
  StudentTestimonial,
  validateInquiryForm,
} from './academyLogic';

test('parseRouteFromLocation and getPathForRoute resolve all 7 academy pages', () => {
  assert.equal(parseRouteFromLocation('/'), 'home');
  assert.equal(parseRouteFromLocation('/programs'), 'programs');
  assert.equal(parseRouteFromLocation('/licensure/'), 'licensure');
  assert.equal(parseRouteFromLocation('/', '#simulation'), 'simulation');
  assert.equal(parseRouteFromLocation('/faculty'), 'faculty');
  assert.equal(parseRouteFromLocation('/admissions'), 'admissions');
  assert.equal(parseRouteFromLocation('/certificates'), 'certificates');
  assert.equal(parseRouteFromLocation('/unknown-page'), 'home');

  assert.equal(getPathForRoute('home'), '/');
  assert.equal(getPathForRoute('programs'), '/programs');
  assert.equal(getPathForRoute('admissions'), '/admissions');
  assert.equal(getPathForRoute('certificates'), '/certificates');
});

test('filterPrograms returns all programmes when group is all and query is empty', () => {
  const results = filterPrograms(COURSE_PROGRAMS, 'all', '');
  assert.equal(results.length, COURSE_PROGRAMS.length);
  assert.equal(results.length, 27);
});

test('filterPrograms filters by group and Our Services keywords accurately', () => {
  const licensure = filterPrograms(COURSE_PROGRAMS, 'licensure', '');
  assert.equal(licensure.length, 2);
  assert.ok(licensure.some((p) => p.title.includes('NCLEX-RN')));

  const caregiver = filterPrograms(COURSE_PROGRAMS, 'all', 'City & Guilds');
  assert.equal(caregiver.length, 1);
  assert.equal(caregiver[0].id, 'city-guilds-caregiver');

  assert.equal(filterPrograms(COURSE_PROGRAMS, 'all', 'Dialysis').length, 1);
  assert.equal(filterPrograms(COURSE_PROGRAMS, 'all', 'BLS').length, 1);
  assert.equal(filterPrograms(COURSE_PROGRAMS, 'all', 'Ventilator').length, 2);
  assert.equal(filterPrograms(COURSE_PROGRAMS, 'all', 'Regional Anesthesia').length, 1);
  assert.equal(filterPrograms(COURSE_PROGRAMS, 'all', 'Fellowship in Laparoscopic').length, 1);
  assert.equal(filterPrograms(COURSE_PROGRAMS, 'all', 'Laparoscopic').length, 2);
  assert.equal(filterPrograms(COURSE_PROGRAMS, 'all', 'Operation Theater').length, 1);

  const empty = filterPrograms(COURSE_PROGRAMS, 'doctors', 'nonexistent-keyword-xyz');
  assert.equal(empty.length, 0);
});

test('countProgramsByGroup totals match COURSE_PROGRAMS length', () => {
  const counts = countProgramsByGroup(COURSE_PROGRAMS);
  assert.equal(counts.all, COURSE_PROGRAMS.length);
  const sum =
    counts.nursing + counts.licensure + counts.doctors + counts.emergency + counts.accredited;
  assert.equal(sum, counts.all);
});

test('validateInquiryForm rejects empty or invalid fields and accepts valid input', () => {
  const invalidResult = validateInquiryForm({
    fullName: 'A',
    email: 'not-an-email',
    phone: '123',
    qualification: '',
    programId: '',
    preferredMode: 'Live Classes',
  });
  assert.equal(invalidResult.valid, false);
  assert.ok(invalidResult.errors.fullName);
  assert.ok(invalidResult.errors.email);
  assert.ok(invalidResult.errors.phone);
  assert.ok(invalidResult.errors.qualification);
  assert.ok(invalidResult.errors.programId);

  const validResult = validateInquiryForm({
    fullName: 'Sita Gurung',
    email: 'sita.gurung@example.com',
    phone: '+977 9841234567',
    qualification: 'B.Sc. Nursing',
    programId: 'critical-care-nurse-training',
    preferredMode: 'Live Classes',
  });
  assert.equal(validResult.valid, true);
  assert.deepEqual(validResult.errors, {});
});

test('generateReferenceCode formats deterministic application receipt codes', () => {
  assert.equal(generateReferenceCode('EA-NUR-101', 1), 'EA-2026-EANUR1-0001');
  assert.equal(generateReferenceCode('EA-CG-301', 42), 'EA-2026-EACG30-0042');
});

test('filterTestimonialsByExam and countTestimonialsByExam group student pass stories accurately', () => {
  const sampleTestimonials: StudentTestimonial[] = [
    {
      id: 't1',
      studentName: 'Pratibha Thapa, RN',
      role: 'Registered Nurse',
      organization: 'Texas Placement',
      examId: 'nclex',
      examLabel: 'Next-Gen NCLEX-RN',
      passedYear: '2026 Cohort',
      studyMode: 'Live + CAT Mocks',
      outcome: 'Passed in 85 Questions',
      quote: 'Structured mock analytics built clarity.',
    },
    {
      id: 't2',
      studentName: 'Sanjita Shrestha, B.Sc. Nursing',
      role: 'Registered Adult Nurse',
      organization: 'UK NHS Pathway',
      examId: 'osce',
      examLabel: 'NMC UK OSCE & CBT',
      passedYear: '2026 Cohort',
      studyMode: '10-Station Simulation',
      outcome: 'Cleared All 10 Stations',
      quote: 'Timed APIE drills fixed my confidence.',
    },
    {
      id: 't3',
      studentName: 'Binita Tamang, PCL Nursing',
      role: 'Staff Nurse',
      organization: 'Kathmandu Hospital',
      examId: 'nnc',
      examLabel: 'Nepal Nursing Council (NNC)',
      passedYear: '2026 Cohort',
      studyMode: 'Live Classes',
      outcome: 'Passed First Sitting',
      quote: 'Mock walkthroughs targeted weak domains.',
    },
  ];

  assert.equal(filterTestimonialsByExam(sampleTestimonials, 'all').length, 3);
  assert.equal(filterTestimonialsByExam(sampleTestimonials, 'nclex').length, 1);
  assert.equal(filterTestimonialsByExam(sampleTestimonials, 'osce')[0].id, 't2');
  assert.equal(filterTestimonialsByExam(sampleTestimonials, 'middle-east').length, 0);

  const counts = countTestimonialsByExam(sampleTestimonials);
  assert.equal(counts.all, 3);
  assert.equal(counts.nclex, 1);
  assert.equal(counts.osce, 1);
  assert.equal(counts.nnc, 1);
  assert.equal(counts['middle-east'], 0);
});

test('buildWhatsAppUrl normalizes Nepal 9809494619 to +977 format and encodes messages', () => {
  assert.equal(buildWhatsAppUrl('9809494619'), 'https://wa.me/9779809494619');
  assert.equal(
    buildWhatsAppUrl('9809494619', 'Hello ACLS batch'),
    'https://wa.me/9779809494619?text=Hello%20ACLS%20batch'
  );
  assert.equal(buildWhatsAppUrl('+977 9809494619'), 'https://wa.me/9779809494619');
});

test('generateBotReply matches flagship programmes and falls back with WhatsApp handoff', () => {
  const licensureNames = LICENSURE_TRACKS.map((t) => t.name);

  const aclsReply = generateBotReply(
    'When is the next ACLS and BLS batch?',
    COURSE_PROGRAMS,
    licensureNames,
    ACADEMY_FACTS.whatsappNumber,
    ACADEMY_FACTS.hours
  );
  assert.equal(aclsReply.matchedProgramId, 'aha-non-aha-bls-acls');
  assert.ok(aclsReply.text.includes('9809494619'));

  const caregiverReply = generateBotReply(
    'Tell me about City & Guilds Caregiver diploma',
    COURSE_PROGRAMS,
    licensureNames,
    ACADEMY_FACTS.whatsappNumber,
    ACADEMY_FACTS.hours
  );
  assert.equal(caregiverReply.matchedProgramId, 'city-guilds-caregiver');

  const nclexReply = generateBotReply(
    'Do you have NCLEX-RN and UK OSCE preparation?',
    COURSE_PROGRAMS,
    licensureNames,
    ACADEMY_FACTS.whatsappNumber,
    ACADEMY_FACTS.hours
  );
  assert.equal(nclexReply.suggestedRoute, 'licensure');

  const fallbackReply = generateBotReply(
    'Any custom hostel arrangement?',
    COURSE_PROGRAMS,
    licensureNames,
    ACADEMY_FACTS.whatsappNumber,
    ACADEMY_FACTS.hours
  );
  assert.ok(fallbackReply.whatsappPrefill.includes('Any custom hostel arrangement?'));
  assert.ok(fallbackReply.text.includes('9809494619'));
});

test('filterFaqsByTopic and countFaqsByTopic cover enrollment, certification, and prerequisites', () => {
  assert.equal(filterFaqsByTopic(ACADEMY_FAQS, 'all').length, ACADEMY_FAQS.length);
  assert.equal(filterFaqsByTopic(ACADEMY_FAQS, 'enrollment').length, 3);
  assert.equal(filterFaqsByTopic(ACADEMY_FAQS, 'certification').length, 3);
  assert.equal(filterFaqsByTopic(ACADEMY_FAQS, 'prerequisites').length, 3);

  const counts = countFaqsByTopic(ACADEMY_FAQS);
  assert.equal(counts.all, 9);
  assert.equal(counts.enrollment + counts.certification + counts.prerequisites, counts.all);
});

test('ACADEMIC_UPDATES reference valid COURSE_PROGRAMS and filter by deadline or cohort', () => {
  const validProgramIds = new Set(COURSE_PROGRAMS.map((p) => p.id));
  assert.ok(ACADEMIC_UPDATES.length >= 4);
  for (const item of ACADEMIC_UPDATES) {
    assert.ok(validProgramIds.has(item.programId), `Invalid programId: ${item.programId}`);
    assert.ok(item.dateText.trim().length > 0);
    assert.ok(item.headline.trim().length > 0);
  }

  assert.equal(filterAcademicUpdates(ACADEMIC_UPDATES, 'all').length, ACADEMIC_UPDATES.length);
  const deadlines = filterAcademicUpdates(ACADEMIC_UPDATES, 'deadline');
  const cohorts = filterAcademicUpdates(ACADEMIC_UPDATES, 'cohort');
  assert.ok(deadlines.length > 0);
  assert.ok(cohorts.length > 0);
  assert.equal(deadlines.length + cohorts.length, ACADEMIC_UPDATES.length);
});

test('SIMULATION_STATIONS and CLINICAL_JOURNEY_STEPS map cleanly to valid academy programmes', () => {
  const validProgramIds = new Set(COURSE_PROGRAMS.map((p) => p.id));
  assert.equal(SIMULATION_STATIONS.length, 4);
  for (const station of SIMULATION_STATIONS) {
    assert.ok(validProgramIds.has(station.programId), `Invalid station programId: ${station.programId}`);
    assert.ok(station.imageSrc.startsWith('/'), `Invalid station imageSrc: ${station.imageSrc}`);
  }
  assert.equal(CLINICAL_JOURNEY_STEPS.length, 4);
});

test('certificate formatting, filename sanitization, and escaped HTML export work accurately', () => {
  assert.equal(formatCertificateParticipantName('  Pratibha Thapa  '), 'Pratibha Thapa');
  assert.equal(formatCertificateParticipantName('   '), "[ Participant's Full Name ]");

  assert.equal(
    formatCertificateTrainingName('Infection Prevention & Control'),
    'INFECTION PREVENTION & CONTROL'
  );
  assert.equal(formatCertificateTrainingName(''), 'INFECTION PREVENTION TRAINING');

  assert.equal(sanitizeCertificateFilename('Sita Gurung'), 'sita-gurung-certificate.html');
  assert.equal(sanitizeCertificateFilename('   '), 'enlight-academy-certificate.html');

  const html = buildCertificateHtmlDocument(
    {
      ...DEFAULT_CERTIFICATE_DRAFT,
      participantName: 'Ramesh <script>alert(1)</script> Koirala',
      trainingName: 'AHA ACLS & BLS Training',
    },
    'https://example.com/logo.png'
  );

  assert.ok(html.includes('Ramesh &lt;script&gt;alert(1)&lt;/script&gt; Koirala'));
  assert.ok(html.includes('AHA ACLS &amp; BLS TRAINING'));
  assert.ok(html.includes('MRS. SAHARA ACHARYA'));
  assert.ok(!html.includes('<script>alert(1)</script>'));
  assert.ok(html.includes('@page { size: A4 portrait; margin: 0; }'));
  assert.ok(html.includes('width: 210mm;'));
  assert.ok(html.includes('height: 297mm;'));
  assert.ok(html.includes(`transform: scale(${A4_PRINT_SPEC.printScale});`));
});

test('A4_PRINT_SPEC preserves exact ISO 216 A4 portrait proportions for printing', () => {
  const canvasRatio = A4_PRINT_SPEC.canvasWidthPx / A4_PRINT_SPEC.canvasHeightPx;
  const a4Ratio = A4_PRINT_SPEC.widthMm / A4_PRINT_SPEC.heightMm;
  assert.ok(Math.abs(canvasRatio - a4Ratio) < 0.001);

  const printedWidthPx96Dpi = A4_PRINT_SPEC.canvasWidthPx * A4_PRINT_SPEC.printScale;
  const printedHeightPx96Dpi = A4_PRINT_SPEC.canvasHeightPx * A4_PRINT_SPEC.printScale;
  const expectedA4WidthPx96Dpi = (A4_PRINT_SPEC.widthMm * 96) / 25.4;
  const expectedA4HeightPx96Dpi = (A4_PRINT_SPEC.heightMm * 96) / 25.4;

  assert.ok(Math.abs(printedWidthPx96Dpi - expectedA4WidthPx96Dpi) < 0.05);
  assert.ok(Math.abs(printedHeightPx96Dpi - expectedA4HeightPx96Dpi) < 0.05);
});

