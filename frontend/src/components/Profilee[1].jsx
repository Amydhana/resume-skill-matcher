const calculateMatchScore = (job, userProfile) => {
  let score = 0;

  if (!userProfile.skills || !userProfile.targetRole) return 50;

  const userSkills = userProfile.skills
    .toLowerCase()
    .split(",")
    .map((s) => s.trim());

  const jobDescription = (job.description || "").toLowerCase();
  const jobTitle = (job.title || "").toLowerCase();

  const matchingSkills = userSkills.filter(
    (skill) => jobDescription.includes(skill) || jobTitle.includes(skill)
  );
  score += (matchingSkills.length / userSkills.length) * 40;

  const targetRole = userProfile.targetRole.toLowerCase();
  if (jobTitle.includes(targetRole)) {
    score += 30;
  } else if (targetRole.split(" ").some((word) => jobTitle.includes(word))) {
    score += 15;
  }

  const jobLocation =
    (job.location?.display_name ||
      job.location?.area?.join(", ") ||
      ""
    ).toLowerCase();

  const userLocation = (userProfile.currentLocation || "").toLowerCase();
  if (jobLocation.includes(userLocation) || userLocation === "india") {
    score += 15;
  }

  if (job.salary_min || job.salary_max) {
    score += 10;
  }

  const created = new Date(job.created);
  const daysSincePosted = (Date.now() - created) / (1000 * 60 * 60 * 24);
  if (daysSincePosted <= 7) score += 5;
  else if (daysSincePosted <= 30) score += 3;

  return Math.min(Math.round(score), 100);
};


// Primary Api

const fetchJobsFromAdzuna = async (query, location, user) => {
  try {
    const APP_ID = "1fa2dcaa";
    const APP_KEY = "4b09375af70f1e4ac146ff5b9bbee484";

    const searchQuery = query || user.targetRole || "software developer";
    const searchLocation = location || user.currentLocation || "bangalore";

    const url = `https://api.adzuna.com/v1/api/jobs/in/search/1?app_id=${APP_ID}&app_key=${APP_KEY}&results_per_page=50&what=${encodeURIComponent(
      searchQuery
    )}&where=${encodeURIComponent(searchLocation)}&content-type=application/json`;

    const response = await fetch(url);

    if (!response.ok) throw new Error("Adzuna API failed");

    const data = await response.json();

    if (!data.results || data.results.length === 0)
      throw new Error("No jobs found");

    const transformedJobs = data.results.map((job) => ({
      id: job.id,
      title: job.title,
      company: job.company?.display_name,
      location: job.location,
      description: job.description,
      salary_min: job.salary_min,
      salary_max: job.salary_max,
      created: job.created,
      redirect_url: job.redirect_url,
      contract_type: job.contract_type,
    }));

    // calculate match score
    const scores = {};
    transformedJobs.forEach((job) => {
      scores[job.id] = calculateMatchScore(job, user);
    });

    // sort by score
    return transformedJobs.sort((a, b) => scores[b.id] - scores[a.id]);
  } catch (error) {
    return false;
  }
};


//

const fetchJobsFromJSearch = async (query, location, user) => {
  try {
    const RAPID_API_KEY = "bbe73ea675msh6f061b7379cd2e2p1beebjsnb8b3d2c7fe3f";

    const searchQuery = `${query || user.targetRole} in ${
      location || user.currentLocation
    }`;

    const url = `https://jsearch.p.rapidapi.com/search?query=${encodeURIComponent(
      searchQuery
    )}&page=1&num_pages=1&date_posted=all`;

    const response = await fetch(url, {
      method: "GET",
      headers: {
        "X-RapidAPI-Key": RAPID_API_KEY,
        "X-RapidAPI-Host": "jsearch.p.rapidapi.com",
      },
    });

    if (!response.ok) throw new Error("JSearch API failed");

    const data = await response.json();

    if (!data.data || data.data.length === 0)
      throw new Error("No jobs found");

    const transformedJobs = data.data.map((job) => ({
      id: job.job_id,
      title: job.job_title,
      company: job.employer_name,
      location: {
        display_name: `${job.job_city || ""}, ${job.job_state || ""}, ${
          job.job_country
        }`,
      },
      description: job.job_description,
      salary_min: job.job_min_salary,
      salary_max: job.job_max_salary,
      created: job.job_posted_at_datetime_utc,
      redirect_url: job.job_apply_link,
      contract_type: job.job_employment_type,
    }));

    const scores = {};
    transformedJobs.forEach((job) => {
      scores[job.id] = calculateMatchScore(job, user);
    });

    return transformedJobs.sort((a, b) => scores[b.id] - scores[a.id]);
  } catch (error) {
    return false;
  }
};


//


const fetchRealTimeJobs = async (query, location, user) => {
  let jobs = [];

  const adzunaJobs = await fetchJobsFromAdzuna(query, location, user);

  if (adzunaJobs) {
    jobs = adzunaJobs;
  } else {
    const jsearchJobs = await fetchJobsFromJSearch(query, location, user);

    if (jsearchJobs) {
      jobs = jsearchJobs;
    } else {
      return { error: "Both APIs failed", jobs: [] };
    }
  }

  return { error: null, jobs };
};

