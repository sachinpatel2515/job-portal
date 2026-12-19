
const normalize = (value) =>
  String(value ?? "").trim().toLowerCase();

const isSame = (first, second) => {
  const a = normalize(first);
  const b = normalize(second);

  return a !== "" && a === b;
};

// Normalize skills and remove duplicates
function getSkillSet(skills) {
  if (!Array.isArray(skills)) {
    return new Set();
  }

  return new Set(
    skills.map(normalize).filter(Boolean)
  );
}

// Calculate number of matching skills
export function countMatchingSkills(
  firstSkills,
  secondSkills
) {
  const first = getSkillSet(firstSkills);
  const second = getSkillSet(secondSkills);

  return [...first].filter(
    (skill) => second.has(skill)
  ).length;
}

// Calculate recommendation score
export function calculateSimilarityScore(
  currentJob,
  candidateJob
) {
  if (!currentJob || !candidateJob) {
    return 0;
  }

  if (currentJob.id === candidateJob.id) {
    return 0;
  }

  let score = 0;

  // 1. Category match
  if (isSame(currentJob.category, candidateJob.category)) {
    score += 40;
  }

  // 2. Matching required skills
  const matchingSkills = countMatchingSkills(
    currentJob.skills,
    candidateJob.skills
  );

  score += matchingSkills * 15;

  // 3. Job type match
  if (isSame(currentJob.type, candidateJob.type)) {
    score += 10;
  }

  // 4. Location match
  if (isSame(currentJob.location, candidateJob.location)) {
    score += 8;
  }

  // 5. Experience match
  if (isSame(currentJob.experience, candidateJob.experience)) {
    score += 5;
  }

  // 6. Company match
  if (isSame(currentJob.company, candidateJob.company)) {
    score += 5;
  }

  return score;
}

// Retrieve and rank similar jobs
export function getSimilarJobs(
  currentJob,
  allJobs = [],
  limit = 4
) {
  if (
    !currentJob ||
    !Array.isArray(allJobs) ||
    !Number.isInteger(limit) ||
    limit <= 0
  ) {
    return [];
  }

  return allJobs

    // Exclude current job
    .filter(
      (job) => job && job.id !== currentJob.id
    )

    // Calculate relevance
    .map((job) => ({
      job,
      score: calculateSimilarityScore(
        currentJob,
        job
      ),
    }))

    // Exclude unrelated jobs
    .filter((item) => item.score > 0)

    // Sort by highest relevance
    .sort((a, b) => {
      const scoreDifference = b.score - a.score;

      if (scoreDifference !== 0) {
        return scoreDifference;
      }

      // Prefer newer jobs when scores are equal
      const dateA = Date.parse(a.job.postedDate);
      const dateB = Date.parse(b.job.postedDate);

      const timeA = Number.isFinite(dateA)
        ? dateA
        : -Infinity;

      const timeB = Number.isFinite(dateB)
        ? dateB
        : -Infinity;

      if (timeA !== timeB) {
        return timeB - timeA;
      }

      return a.job.id - b.job.id;
    })

    // Limit recommendation count
    .slice(0, limit)

    // Return original job objects
    .map((item) => item.job);
}
