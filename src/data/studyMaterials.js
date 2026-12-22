const BASE_SECTIONS = {
  'upper-extremities': {
    label: 'Upper Extremities',
    focus: 'shoulder girdle, elbow, wrist, and hand kinetic chain',
  },
  'lower-extremities': {
    label: 'Lower Extremities',
    focus: 'hip, thigh, lower leg, ankle, and foot biomechanics',
  },
  'mid-body-spine': {
    label: 'Mid-Body & Spine',
    focus: 'cervical, thoracic, lumbar spine, and core stabilization',
  },
  shoulder: {
    label: 'Shoulder',
    focus: 'glenohumeral joint, scapular mechanics, and rotator cuff control',
  },
  knee: {
    label: 'Knee',
    focus: 'patellofemoral tracking, tibiofemoral stability, and extensor-flexor balance',
  },
}

/**
 * Returns structured self-paced study resources for a given course.
 * Categories: 'PDF' | 'Document' | 'Video' | 'Reference'
 */
export function getStudyResourcesForCourse(courseId) {
  const meta = BASE_SECTIONS[courseId] || BASE_SECTIONS.shoulder

  return [
    {
      id: `${courseId}-pdf-guide`,
      courseId,
      title: `${meta.label} — Core Study Manual`,
      type: 'PDF',
      fileSize: '2.4 MB',
      summary: `Primary distance-learning study manual covering ${meta.focus}.`,
      sections: [
        {
          heading: '1. Introduction to Self-Paced Study',
          body: `Welcome to the ${meta.label} distance-learning manual. This guide is designed for independent, self-paced review alongside your sent course materials. You may read sections in any order that supports your clinical or training goals.`,
        },
        {
          heading: '2. Neuromuscular Assessment Principles',
          body: `Trigenics® evaluation focuses on identifying functional neuromuscular imbalances across the ${meta.focus}. Begin by observing resting posture, active range of motion, and resisted muscle testing responses before applying any targeted protocol.`,
        },
        {
          heading: '3. Integrating Practical Observation',
          body: `As you review each anatomical landmark in your sent materials, practice palpation and movement screening at your own pace. Bookmark key sections for quick reference before proceeding to your module review.`,
        },
      ],
    },
    {
      id: `${courseId}-doc-checklist`,
      courseId,
      title: `${meta.label} — Clinical Assessment Worksheet`,
      type: 'Document',
      fileSize: '840 KB',
      summary: `Structured observation worksheet and movement screening notes for ${meta.label.toLowerCase()}.`,
      sections: [
        {
          heading: 'Assessment Preparation',
          body: `Use this worksheet to organize your observations while studying the ${meta.label} curriculum. Record baseline range-of-motion notes and bilateral comparisons.`,
        },
        {
          heading: 'Key Screening Checkpoints',
          body: `1. Visual symmetry and resting alignment.\n2. Active movement quality and end-range comfort.\n3. Resisted neuromuscular engagement across primary stabilizers of the ${meta.focus}.`,
        },
      ],
    },
    {
      id: `${courseId}-video-walkthrough`,
      courseId,
      title: `${meta.label} — Neuromuscular Walkthrough`,
      type: 'Video',
      fileSize: '48.6 MB',
      summary: `Visual demonstration of anatomical landmarks and functional movement cues for the ${meta.focus}.`,
      chapters: [
        'Landmark Identification & Palpation',
        'Active & Resisted Movement Screening',
        'Summary of Key Clinical Cues',
      ],
      sections: [
        {
          heading: 'Video Study Notes',
          body: `This visual walkthrough complements your written ${meta.label} distance-learning materials. Pause and replay any segment as needed at your own pace.`,
        },
      ],
    },
    {
      id: `${courseId}-ref-atlas`,
      courseId,
      title: `${meta.label} — Anatomical Reference Guide`,
      type: 'Reference',
      fileSize: '1.6 MB',
      summary: `Quick-reference anatomical glossary and muscle-nerve pairing chart for ${meta.label.toLowerCase()}.`,
      sections: [
        {
          heading: 'Anatomical & Neuromuscular Reference',
          body: `Keep this reference guide bookmarked while working through the ${meta.label} manual. It summarizes primary agonists, antagonists, and stabilizing musculature involved in ${meta.focus}.`,
        },
        {
          heading: 'Self-Study Tip',
          body: `Cross-reference these terms with your sent course materials whenever you want to reinforce anatomical terminology.`,
        },
      ],
    },
  ]
}

export function getStudyResourceById(courseId, resourceId) {
  return getStudyResourcesForCourse(courseId).find((r) => r.id === resourceId)
}
