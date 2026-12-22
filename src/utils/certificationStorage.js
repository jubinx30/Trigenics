import { getCourseById } from '../data/courses'

const EXAM_RESULTS_KEY = 'trigenics_exam_results'
const ENQUIRY_STORAGE_KEY = 'trigenics_upgrade_enquiries'

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

/**
 * Returns all RTP® certifications earned via passed examinations.
 */
export function getEarnedCertifications() {
  const results = readJson(EXAM_RESULTS_KEY, {})
  return Object.values(results)
    .filter((res) => res && res.passed === true)
    .map((res) => {
      const course = getCourseById(res.courseId)
      return {
        courseId: res.courseId,
        courseName: course?.title || res.courseId,
        designation: 'RTP®',
        designationFull: 'Registered Trigenics Practitioner®',
        status: 'Awarded',
        awardDate: res.submittedAt,
        certificateIdPlaceholder: 'Demonstration Certificate (ID Pending Official Issuance)',
      }
    })
    .sort((a, b) => new Date(b.awardDate) - new Date(a.awardDate))
}

/**
 * Returns an earned certification for a specific course, or null if not passed.
 */
export function getEarnedCertificationForCourse(courseId) {
  return (
    getEarnedCertifications().find((cert) => cert.courseId === courseId) || null
  )
}

/**
 * Generates and downloads a demonstration certificate HTML file.
 */
export function downloadDemonstrationCertificate({
  learnerName,
  courseName,
  awardDateFormatted,
}) {
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Trigenics RTP Demonstration Certificate</title>
  <style>
    body { font-family: Inter, system-ui, sans-serif; background: #F6F9FC; padding: 40px; color: #172B4D; }
    .cert { max-width: 760px; margin: 0 auto; background: #FFFFFF; border: 3px solid #173F70; border-radius: 20px; padding: 48px; box-shadow: 0 12px 32px rgba(23,63,112,0.12); position: relative; }
    .gold-bar { height: 6px; background: linear-gradient(90deg, #173F70, #258BC9, #D4AF37); border-radius: 999px; margin-bottom: 28px; }
    .brand { font-size: 14px; font-weight: 800; letter-spacing: 0.16em; color: #173F70; text-transform: uppercase; }
    .demo-tag { display: inline-block; margin-top: 8px; padding: 4px 12px; border-radius: 999px; background: #FEF3C7; color: #92400E; font-size: 11px; font-weight: 700; }
    h1 { font-size: 28px; color: #173F70; margin: 24px 0 8px; }
    .name { font-size: 32px; font-weight: 800; color: #258BC9; margin: 16px 0; }
    .course { font-size: 18px; font-weight: 700; color: #172B4D; }
    .meta { margin-top: 32px; padding-top: 20px; border-top: 1px solid #E2E8F0; display: flex; justify-content: space-between; font-size: 12px; color: #718096; }
  </style>
</head>
<body>
  <div class="cert">
    <div class="gold-bar"></div>
    <div class="brand">TRIGENICS® ACADEMY</div>
    <div class="demo-tag">DEMONSTRATION CERTIFICATE</div>
    <h1>Registered Trigenics Practitioner® (RTP®)</h1>
    <p>This demonstration certificate recognizes that</p>
    <div class="name">${learnerName}</div>
    <p>has successfully completed the distance-learning examination for</p>
    <div class="course">${courseName}</div>
    <div class="meta">
      <div><strong>Award Date:</strong> ${awardDateFormatted}</div>
      <div><strong>Certificate ID:</strong> [Placeholder — Issued Upon Official Verification]</div>
    </div>
  </div>
</body>
</html>`

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `trigenics-rtp-demo-certificate-${courseName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.html`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

/**
 * Saves an upgrade enquiry locally in localStorage.
 */
export function saveUpgradeEnquiry(enquiry) {
  const existing = readJson(ENQUIRY_STORAGE_KEY, [])
  const next = [
    {
      id: `enq-${Date.now()}`,
      ...enquiry,
      submittedAt: new Date().toISOString(),
    },
    ...existing,
  ]
  localStorage.setItem(ENQUIRY_STORAGE_KEY, JSON.stringify(next))
  return next[0]
}
