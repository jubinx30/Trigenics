/**
 * Generates and downloads a real sample study document for offline self-paced review.
 */
export function downloadSampleResource(resource) {
  const lines = [
    `TRIGENICS ACADEMY — SELF-PACED DISTANCE LEARNING`,
    `================================================`,
    `Title: ${resource.title}`,
    `Type: ${resource.type}${resource.fileSize ? ` (${resource.fileSize})` : ''}`,
    ``,
    `Summary:`,
    resource.summary,
    ``,
    ...(resource.sections || []).flatMap((sec) => [
      sec.heading,
      `-`.repeat(sec.heading.length),
      sec.body,
      ``,
    ]),
  ]

  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  const safeName = resource.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

  link.href = url
  link.download = `${safeName}-sample.txt`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
