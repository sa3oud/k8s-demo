const express = require('express');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// In-memory store (resets on pod restart — intentional for demo)
const store = {
  submissions: [],
  total: 0,
};

// POST /api/results — called by survey app on Step 4
app.post('/api/results', (req, res) => {
  const { name, city, occupation, skillToTeach, skillToLearn,
          hasToolToLend, hasSpace, openToStranger,
          preferredContext, frequency, fortunaCode } = req.body;

  if (!name || !city || !fortunaCode) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const entry = {
    id: store.total + 1,
    name,
    city,
    occupation,
    skillToTeach,
    skillToLearn,
    hasToolToLend,
    hasSpace,
    openToStranger,
    preferredContext,
    frequency,
    fortunaCode,
    submittedAt: new Date().toISOString(),
  };

  store.submissions.push(entry);
  store.total += 1;

  console.log(`[${new Date().toISOString()}] New submission #${store.total} from ${name} (${city})`);

  res.status(201).json({ ok: true, id: entry.id, fortunaCode });
});

// GET /api/stats — called by docs homepage
app.get('/api/stats', (req, res) => {
  const cities = {};
  const skills = {};
  const contexts = {};
  let openCount = 0;
  let toolCount = 0;
  let spaceCount = 0;

  store.submissions.forEach(s => {
    // Cities
    cities[s.city] = (cities[s.city] || 0) + 1;
    // Skills
    if (s.skillToTeach) skills[s.skillToTeach] = (skills[s.skillToTeach] || 0) + 1;
    // Contexts
    (s.preferredContext || []).forEach(c => {
      contexts[c] = (contexts[c] || 0) + 1;
    });
    if (s.openToStranger) openCount++;
    if (s.hasToolToLend)  toolCount++;
    if (s.hasSpace)       spaceCount++;
  });

  const topCities = Object.entries(cities)
    .sort((a, b) => b[1] - a[1]).slice(0, 5)
    .map(([city, count]) => ({ city, count }));

  const topSkills = Object.entries(skills)
    .sort((a, b) => b[1] - a[1]).slice(0, 5)
    .map(([skill, count]) => ({ skill, count }));

  const topContexts = Object.entries(contexts)
    .sort((a, b) => b[1] - a[1]).slice(0, 5)
    .map(([context, count]) => ({ context, count }));

  res.json({
    total: store.total,
    openToStranger: openCount,
    hasToolToLend: toolCount,
    hasSpace: spaceCount,
    topCities,
    topSkills,
    topContexts,
    lastSubmission: store.submissions[store.submissions.length - 1] || null,
  });
});

// Health check — used by K8s liveness probe
app.get('/health', (req, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`[API] BonoboLab Results API running on port ${PORT}`);
});
