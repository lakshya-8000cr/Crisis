const fs = require("fs/promises");
const path = require("path");

const storePath = path.join(__dirname, "..", "..", "data", "reports.json");

async function ensureStore() {
  try {
    await fs.access(storePath);
  } catch (error) {
    const initialData = { reports: [] };
    await fs.writeFile(storePath, JSON.stringify(initialData, null, 2), "utf-8");
  }
}

async function readStore() {
  await ensureStore();
  const raw = await fs.readFile(storePath, "utf-8");
  return JSON.parse(raw);
}

async function writeStore(data) {
  await fs.writeFile(storePath, JSON.stringify(data, null, 2), "utf-8");
}

async function getReports() {
  const store = await readStore();
  return [...store.reports].sort((a, b) => b.id - a.id);
}

async function getReportById(id) {
  const reports = await getReports();
  return reports.find((report) => report.id === id);
}

async function addReport(input) {
  const store = await readStore();

  const report = {
    id: Date.now(),
    zone: input.zone,
    severity: input.severity,
    issueType: input.issueType,
    population: Number(input.population),
    notes: input.notes || "",
    createdAt: new Date().toISOString()
  };

  store.reports.push(report);
  await writeStore(store);

  return report;
}

// ============================================
// UPDATE Report Function
// ============================================
async function updateReport(id, updates) {
  const store = await readStore();
  const index = store.reports.findIndex((report) => report.id === id);

  if (index === -1) {
    throw new Error("Report not found");
  }

  // Update the report with new data
  store.reports[index] = {
    ...store.reports[index],
    ...updates,
    updatedAt: new Date().toISOString()
  };

  await writeStore(store);
  return store.reports[index];
}

// ============================================
// DELETE Report Function
// ============================================
async function deleteReport(id) {
  const store = await readStore();
  const initialLength = store.reports.length;

  store.reports = store.reports.filter((report) => report.id !== id);

  if (store.reports.length === initialLength) {
    throw new Error("Report not found");
  }

  await writeStore(store);
  return true;
}

module.exports = {
  getReports,
  getReportById,
  addReport,
  updateReport,
  deleteReport
};
