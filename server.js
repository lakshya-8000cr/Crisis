// ============================================
// LECTURE 5-8: File Handling & Module System
// ============================================
const express = require("express");  // External module from NPM
const path = require("path");        // Built-in Node.js module
const fs = require("fs");            // File System module

// ============================================
// LECTURE 13-16: Import custom modules
// ============================================
const { getReports, getReportById, addReport, updateReport, deleteReport } = require("./src/modules/dataStore");
const { predictRiskZones, suggestResources, runSimulation } = require("./src/modules/riskEngine");
const { buildAlert } = require("./src/modules/alertEngine");
const { requestLogger } = require("./src/modules/logger");

// ============================================
// LECTURE 17-20: Express Framework Setup
// ============================================
const app = express();
const PORT = process.env.PORT || 3000;

// ============================================
// Middleware: Body parsers
// ============================================
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(requestLogger);  // Custom middleware

// ============================================
// LECTURE 21-24: Serve Static Files
// ============================================
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    message: "CrisisBrain backend is running",
    time: new Date().toISOString()
  });
});

app.get("/api/disasters", async (req, res, next) => {
  try {
    const severityFilter = req.query.severity;
    const reports = await getReports();

    const filteredReports = severityFilter
      ? reports.filter((report) => report.severity === severityFilter)
      : reports;

    res.json({ count: filteredReports.length, reports: filteredReports });
  } catch (error) {
    next(error);
  }
});

app.get("/api/disasters/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const report = await getReportById(id);

    if (!report) {
      return res.status(404).json({ message: "Report not found" });
    }

    return res.json(report);
  } catch (error) {
    return next(error);
  }
});

app.get("/api/reports", async (req, res, next) => {
  try {
    const reports = await getReports();
    res.json({ count: reports.length, reports });
  } catch (error) {
    next(error);
  }
});

app.post("/api/reports", async (req, res, next) => {
  try {
    const { zone, severity, issueType, population, notes } = req.body;

    if (!zone || !severity || !issueType || !population) {
      return res.status(400).json({
        message: "zone, severity, issueType and population are required"
      });
    }

    const savedReport = await addReport({
      zone,
      severity,
      issueType,
      population: Number(population),
      notes: notes || ""
    });

    return res.status(201).json({ message: "Report submitted", report: savedReport });
  } catch (error) {
    return next(error);
  }
});

// ============================================
// LECTURE 21-24: PUT Method - Update Report
// Route Parameters: /api/reports/:id
// ============================================
app.put("/api/reports/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const { zone, severity, issueType, population, notes } = req.body;

    // Check if report exists
    const existingReport = await getReportById(id);
    if (!existingReport) {
      return res.status(404).json({ message: "Report not found" });
    }

    // Update report
    const updatedReport = await updateReport(id, {
      zone: zone || existingReport.zone,
      severity: severity || existingReport.severity,
      issueType: issueType || existingReport.issueType,
      population: population ? Number(population) : existingReport.population,
      notes: notes !== undefined ? notes : existingReport.notes
    });

    return res.status(200).json({ 
      message: "Report updated successfully", 
      report: updatedReport 
    });
  } catch (error) {
    return next(error);
  }
});

// ============================================
// LECTURE 21-24: DELETE Method - Delete Report
// Route Parameters: /api/reports/:id
// ============================================
app.delete("/api/reports/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);

    // Check if report exists
    const existingReport = await getReportById(id);
    if (!existingReport) {
      return res.status(404).json({ message: "Report not found" });
    }

    await deleteReport(id);

    return res.status(200).json({ 
      message: "Report deleted successfully",
      deletedId: id
    });
  } catch (error) {
    return next(error);
  }
});

// ============================================
// LECTURE 21-24: PATCH Method - Partial Update
// ============================================
app.patch("/api/reports/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const updates = req.body;

    const existingReport = await getReportById(id);
    if (!existingReport) {
      return res.status(404).json({ message: "Report not found" });
    }

    // Merge only provided fields
    const patchedReport = await updateReport(id, {
      ...existingReport,
      ...updates,
      id: existingReport.id,  // Never change ID
      createdAt: existingReport.createdAt  // Never change creation time
    });

    return res.status(200).json({ 
      message: "Report partially updated", 
      report: patchedReport 
    });
  } catch (error) {
    return next(error);
  }
});

app.get("/api/risk-zones", async (req, res, next) => {
  try {
    const reports = await getReports();

    const weather = {
      rainfall: Number(req.query.rainfall || 35),
      windSpeed: Number(req.query.windSpeed || 25),
      temperature: Number(req.query.temperature || 30)
    };

    const prediction = predictRiskZones(reports, weather);

    res.json({ weather, prediction });
  } catch (error) {
    next(error);
  }
});

app.post("/api/alerts/test", async (req, res, next) => {
  try {
    const reports = await getReports();
    const prediction = predictRiskZones(reports, {
      rainfall: 40,
      windSpeed: 30,
      temperature: 32
    });

    const selectedZone = req.body.zone || (prediction.topZones[0] && prediction.topZones[0].zone);

    if (!selectedZone) {
      return res.status(400).json({ message: "No zone available for alert" });
    }

    const zoneInfo = prediction.topZones.find((zone) => zone.zone === selectedZone) || {
      zone: selectedZone,
      riskLevel: "medium",
      score: 50
    };

    const alert = buildAlert(zoneInfo);
    return res.json(alert);
  } catch (error) {
    return next(error);
  }
});

app.post("/api/resources/suggest", async (req, res, next) => {
  try {
    const reports = await getReports();
    const prediction = predictRiskZones(reports, {
      rainfall: 42,
      windSpeed: 33,
      temperature: 29
    });

    const selectedZones = Array.isArray(req.body.selectedZones)
      ? req.body.selectedZones
      : prediction.topZones.slice(0, 3);

    const suggestions = suggestResources(selectedZones);

    return res.json({ suggestions });
  } catch (error) {
    return next(error);
  }
});

app.post("/api/simulate", async (req, res, next) => {
  try {
    const { scenario, zones } = req.body;
    const simulationResult = runSimulation(scenario || "flood-drill", zones || []);

    return res.json(simulationResult);
  } catch (error) {
    return next(error);
  }
});

// ============================================
// LECTURE 21-24: File Streaming Example
// Serving static HTML file using streams
// ============================================
app.get("/report-guide", (req, res, next) => {
  try {
    const filePath = path.join(__dirname, "public", "report-guide.html");
    const stream = fs.createReadStream(filePath);

    res.setHeader("Content-Type", "text/html; charset=utf-8");
    
    // Stream file to response
    stream.pipe(res);

    // Handle stream errors
    stream.on("error", (err) => {
      next(err);
    });
  } catch (error) {
    next(error);
  }
});

// ============================================
// LECTURE 21-24: 404 Handler (Route Not Found)
// Middleware that runs when no route matches
// ============================================
app.use((req, res) => {
  res.status(404).json({ 
    error: "Route not found",
    path: req.originalUrl,
    method: req.method,
    suggestion: "Check API documentation for available endpoints"
  });
});

// ============================================
// LECTURE 21-24: Exception Handling Middleware
// Global error handler for all errors
// ============================================
app.use((err, req, res, next) => {
  // Log error details
  console.error("Error occurred:");
  console.error("Path:", req.originalUrl);
  console.error("Method:", req.method);
  console.error("Error:", err.message);
  console.error("Stack:", err.stack);

  // Determine status code
  const statusCode = err.statusCode || 500;

  // Send error response
  res.status(statusCode).json({
    error: "Internal server error",
    message: err.message,
    path: req.originalUrl,
    timestamp: new Date().toISOString(),
    // Include stack trace only in development
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// ============================================
// Start Express Server
// ============================================
app.listen(PORT, () => {
  console.log(`\n${"=".repeat(60)}`);
  console.log(`🚀 CrisisBrain Express Server Running`);
  console.log(`${"=".repeat(60)}`);
  console.log(`📍 URL: http://localhost:${PORT}`);
  console.log(`📚 Framework: Express.js (Lectures 17-20)`);
  console.log(`📡 Static Files: /public (Lectures 21-24)`);
  console.log(`🔧 Middleware: Body Parser, Logger, Error Handler`);
  console.log(`${"=".repeat(60)}\n`);
});
