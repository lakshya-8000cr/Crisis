# 📚 CrisisBrain Backend - Complete Syllabus Guide

## 📖 Table of Contents
1. [Node.js Basics & Architecture](#lecture-1-4)
2. [File Handling & Environment Setup](#lecture-5-8)
3. [Node.js Advantages & Module System](#lecture-9-12)
4. [HTTP Module & Creating Endpoints](#lecture-13-16)
5. [Express Framework](#lecture-17-20)
6. [Routing & File Streaming](#lecture-21-24)

---

## 🎯 Lecture 1-4: Client-Server Architecture

### **Client-Server Ka Concept**

```
Client (Browser/Mobile App)
        ↓
   HTTP Request
        ↓
Server (Node.js Backend)
        ↓
  Process Request
        ↓
   HTTP Response
        ↓
Client (Display Data)
```

### **CrisisBrain Architecture**

1. **Client Side** → `index.html` + `app.js` (Frontend)
2. **Server Side** → `server.js` (Backend)
3. **Data Storage** → `data/reports.json` (File-based database)

### **Request Flow Example:**
```
User submits form → POST /api/reports → Server processes → Saves to JSON → Returns success
```

---

## 🎯 Lecture 5-8: Installing Node.js & File Handling

### **1. Environment Setup**

```json
// package.json - Project configuration
{
  "name": "dis",
  "version": "1.0.0",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",           // Express server
    "start:http": "node basic-http-server.js"  // HTTP module server
  },
  "dependencies": {
    "express": "^5.2.1"   // External module from NPM
  }
}
```

### **2. File Handling Module - `dataStore.js`**

#### **File Dependencies:**
```javascript
const fs = require("fs/promises");  // Async file operations
const path = require("path");       // Path management
```

#### **Key Operations:**

**A. Ensure File Exists**
```javascript
async function ensureStore() {
  try {
    await fs.access(storePath);  // Check if file exists
  } catch (error) {
    // File doesn't exist, create it
    await fs.writeFile(storePath, JSON.stringify({ reports: [] }));
  }
}
```

**B. Read File**
```javascript
async function readStore() {
  await ensureStore();
  const raw = await fs.readFile(storePath, "utf-8");  // Read file
  return JSON.parse(raw);  // Convert JSON string to object
}
```

**C. Write File**
```javascript
async function writeStore(data) {
  // Write object as formatted JSON
  await fs.writeFile(storePath, JSON.stringify(data, null, 2));
}
```

### **3. File Dependency Chain**
```
server.js
   ↓ requires
dataStore.js
   ↓ uses
fs/promises module
   ↓ operates on
data/reports.json
```

---

## 🎯 Lecture 9-12: Understanding Node.js

### **Advantages of Node.js**

1. **JavaScript Everywhere** 🌐
   - Same language for frontend and backend
   - Example: `app.js` (frontend) + `server.js` (backend)

2. **Non-Blocking I/O** ⚡
   ```javascript
   // Multiple requests handled simultaneously
   app.get("/api/disasters", async (req, res) => {
     const reports = await getReports();  // Non-blocking
     res.json(reports);
   });
   ```

3. **NPM Ecosystem** 📦
   - Express framework installed via: `npm install express`
   - 2+ million packages available

4. **Perfect for Real-Time Apps** 🔄
   - Crisis reporting system needs instant updates
   - Node.js handles concurrent requests efficiently

### **Disadvantages**

1. **Not for CPU-Heavy Tasks** ❌
   - Image processing, video encoding
   - Solution: Use worker threads or microservices

2. **Callback Hell** 😵
   ```javascript
   // Old way (callback hell)
   fs.readFile(path, (err, data) => {
     JSON.parse(data, (err, obj) => {
       processData(obj, (err, result) => {
         // Many nested callbacks
       });
     });
   });

   // Modern way (async/await)
   const data = await fs.readFile(path);
   const obj = JSON.parse(data);
   const result = await processData(obj);
   ```

---

## 🎯 Lecture 13-16: HTTP Module & Creating Endpoints

### **See: `basic-http-server.js`**

### **1. Creating Server Without Framework**

```javascript
const http = require("http");  // Built-in module

const server = http.createServer((req, res) => {
  // Handle incoming requests
});

server.listen(4000, () => {
  console.log("Server running on port 4000");
});
```

### **2. Understanding Request & Response**

```javascript
server.createServer((req, res) => {
  // REQUEST object has:
  console.log(req.method);    // GET, POST, PUT, DELETE
  console.log(req.url);       // /api/info
  console.log(req.headers);   // Headers sent by client

  // RESPONSE methods:
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ message: "Success" }));
});
```

### **3. Creating Different Endpoints**

```javascript
// GET endpoint
if (req.method === "GET" && req.url === "/api/info") {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ message: "API Info" }));
}

// POST endpoint
if (req.method === "POST" && req.url === "/api/submit") {
  let body = "";
  
  // Collect data chunks
  req.on("data", (chunk) => {
    body += chunk.toString();
  });
  
  // Process complete data
  req.on("end", () => {
    const data = JSON.parse(body);
    res.end(JSON.stringify({ received: data }));
  });
}
```

### **4. NPM & Module Imports**

```javascript
// Built-in modules (no installation needed)
const http = require("http");
const fs = require("fs");
const path = require("path");

// External modules (installed via NPM)
const express = require("express");  // npm install express

// Custom modules (your own files)
const { getReports } = require("./src/modules/dataStore");
```

---

## 🎯 Lecture 17-20: Express Framework

### **Why Express?**

Native HTTP module is tedious:
```javascript
// Native way (complex)
if (req.method === "GET" && req.url === "/api/data") {
  // Handle request
}
```

Express makes it simple:
```javascript
// Express way (simple)
app.get("/api/data", (req, res) => {
  res.json({ message: "Success" });
});
```

### **Setting Up Express**

```javascript
const express = require("express");
const app = express();  // Create Express application

// Middleware
app.use(express.json());  // Parse JSON bodies
app.use(express.static("public"));  // Serve static files

// Routes
app.get("/", (req, res) => {
  res.send("Hello World");
});

// Start server
app.listen(3000);
```

### **Middleware Concept**

```
Request → Middleware 1 → Middleware 2 → Route Handler → Response
```

**Example:**
```javascript
// Middleware 1: Logger
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();  // Pass to next middleware
});

// Middleware 2: JSON Parser
app.use(express.json());

// Route Handler
app.post("/api/reports", (req, res) => {
  console.log(req.body);  // Parsed by json middleware
  res.json({ success: true });
});
```

---

## 🎯 Lecture 21-24: Routing, Static Files & Exceptions

### **1. Routing Methods**

#### **GET - Retrieve Data**
```javascript
app.get("/api/disasters", async (req, res) => {
  const reports = await getReports();
  res.json({ reports });
});
```

#### **POST - Create Data**
```javascript
app.post("/api/reports", async (req, res) => {
  const { zone, severity, issueType, population } = req.body;
  const report = await addReport({ zone, severity, issueType, population });
  res.status(201).json({ message: "Created", report });
});
```

#### **PUT - Update Entire Resource**
```javascript
app.put("/api/reports/:id", async (req, res) => {
  const id = req.params.id;
  const updatedReport = await updateReport(id, req.body);
  res.json({ message: "Updated", report: updatedReport });
});
```

#### **DELETE - Remove Resource**
```javascript
app.delete("/api/reports/:id", async (req, res) => {
  const id = req.params.id;
  await deleteReport(id);
  res.json({ message: "Deleted" });
});
```

#### **PATCH - Partial Update**
```javascript
app.patch("/api/reports/:id", async (req, res) => {
  const id = req.params.id;
  const updates = req.body;  // Only changed fields
  const report = await updateReport(id, updates);
  res.json({ report });
});
```

### **2. Route Parameters**

```javascript
// URL parameter
app.get("/api/disasters/:id", (req, res) => {
  const id = req.params.id;  // Extract from URL
  // Example: /api/disasters/123 → id = "123"
});

// Query parameters
app.get("/api/disasters", (req, res) => {
  const severity = req.query.severity;
  // Example: /api/disasters?severity=high → severity = "high"
});
```

### **3. Serving Static Files**

```javascript
// Serve entire public folder
app.use(express.static(path.join(__dirname, "public")));

// Now accessible:
// http://localhost:3000/index.html
// http://localhost:3000/style.css
// http://localhost:3000/app.js
```

### **4. File Streaming**

**Why Streaming?**
- Efficient for large files
- Doesn't load entire file in memory
- Starts sending data immediately

```javascript
app.get("/report-guide", (req, res) => {
  const filePath = path.join(__dirname, "public", "report-guide.html");
  
  // Create read stream
  const stream = fs.createReadStream(filePath);
  
  // Set response headers
  res.setHeader("Content-Type", "text/html");
  
  // Pipe stream to response
  stream.pipe(res);
  
  // Handle errors
  stream.on("error", (err) => {
    res.status(500).send("Error reading file");
  });
});
```

### **5. Exception Handling**

#### **Try-Catch in Routes**
```javascript
app.get("/api/disasters", async (req, res, next) => {
  try {
    const reports = await getReports();
    res.json({ reports });
  } catch (error) {
    next(error);  // Pass error to error handler
  }
});
```

#### **404 Handler (Route Not Found)**
```javascript
app.use((req, res) => {
  res.status(404).json({ 
    error: "Route not found",
    path: req.originalUrl 
  });
});
```

#### **Global Error Handler**
```javascript
app.use((err, req, res, next) => {
  console.error("Error:", err.message);
  
  res.status(500).json({
    error: "Internal server error",
    message: err.message,
    path: req.originalUrl,
    timestamp: new Date().toISOString()
  });
});
```

---

## 🔥 Complete API Reference

### **1. Health Check**
```bash
GET http://localhost:3000/api/health
```
Response:
```json
{
  "status": "ok",
  "message": "CrisisBrain backend is running",
  "time": "2026-03-08T10:30:00.000Z"
}
```

### **2. Get All Reports**
```bash
GET http://localhost:3000/api/disasters
GET http://localhost:3000/api/disasters?severity=high  # Filter by severity
```

### **3. Get Single Report**
```bash
GET http://localhost:3000/api/disasters/:id
# Example: GET http://localhost:3000/api/disasters/1234567890
```

### **4. Create Report**
```bash
POST http://localhost:3000/api/reports
Content-Type: application/json

{
  "zone": "Coastal-East",
  "severity": "high",
  "issueType": "flood",
  "population": 5000,
  "notes": "Rising water levels"
}
```

### **5. Update Report (Full)**
```bash
PUT http://localhost:3000/api/reports/:id
Content-Type: application/json

{
  "zone": "Coastal-East",
  "severity": "critical",
  "issueType": "flood",
  "population": 8000,
  "notes": "Situation worsening"
}
```

### **6. Update Report (Partial)**
```bash
PATCH http://localhost:3000/api/reports/:id
Content-Type: application/json

{
  "severity": "critical"
}
```

### **7. Delete Report**
```bash
DELETE http://localhost:3000/api/reports/:id
```

### **8. Risk Prediction**
```bash
GET http://localhost:3000/api/risk-zones?rainfall=40&windSpeed=30
```

### **9. Generate Alert**
```bash
POST http://localhost:3000/api/alerts/test
Content-Type: application/json

{
  "zone": "Coastal-East"
}
```

### **10. Resource Suggestion**
```bash
POST http://localhost:3000/api/resources/suggest
```

### **11. Run Simulation**
```bash
POST http://localhost:3000/api/simulate
Content-Type: application/json

{
  "scenario": "flood-drill",
  "zones": ["Zone-A", "Zone-B"]
}
```

---

## 📁 Module Structure Explanation

```
Crisis/
│
├── server.js                    # Main Express server (Lectures 17-24)
├── basic-http-server.js         # Native HTTP server (Lectures 13-16)
├── package.json                 # NPM configuration (Lectures 13-16)
│
├── data/
│   └── reports.json             # File-based storage (Lectures 5-8)
│
├── public/                      # Static files (Lectures 21-24)
│   ├── index.html               # Frontend
│   ├── app.js                   # Client-side JavaScript
│   ├── style.css                # Styling
│   └── report-guide.html        # Static page
│
└── src/modules/                 # Custom modules (Lectures 13-16)
    ├── dataStore.js             # File handling & CRUD
    ├── riskEngine.js            # Business logic
    ├── alertEngine.js           # Alert generation
    └── logger.js                # Request logging middleware
```

---

## 🚀 Running the Application

### **1. Start Express Server (Main)**
```bash
npm start
# or
node server.js
```
Server runs on: `http://localhost:3000`

### **2. Start HTTP Module Server**
```bash
npm run start:http
# or
node basic-http-server.js
```
Server runs on: `http://localhost:4000`

---

## 💡 Key Concepts Summary

### **Module System**
```javascript
// Export
module.exports = { functionName };

// Import
const { functionName } = require("./module");
```

### **Async Operations**
```javascript
// Always use async/await for file operations
async function getData() {
  const data = await fs.readFile(path);
  return JSON.parse(data);
}
```

### **Request/Response Cycle**
```
Client Request → Express Router → Middleware → Route Handler → Response
                                      ↓
                                Error Handler (if error occurs)
```

### **Status Codes**
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `404` - Not Found
- `500` - Internal Server Error

---

## 🎓 Syllabus Coverage Checklist

- ✅ **Lectures 1-4:** Client-Server Architecture explained
- ✅ **Lectures 5-8:** File handling in `dataStore.js`
- ✅ **Lectures 9-12:** Node.js advantages/disadvantages documented
- ✅ **Lectures 13-16:** HTTP module in `basic-http-server.js`
- ✅ **Lectures 17-20:** Express framework in `server.js`
- ✅ **Lectures 21-24:** All routing methods, static files, file streaming, exception handling

---

## 📝 Testing Tips

### **Using Browser**
- Open `http://localhost:3000` for the main app
- Use browser DevTools → Network tab to see requests

### **Using Postman/Thunder Client**
- Test POST, PUT, DELETE methods
- Add JSON body for POST/PUT requests
- Check response status codes

### **Using curl**
```bash
# GET request
curl http://localhost:3000/api/health

# POST request
curl -X POST http://localhost:3000/api/reports \
  -H "Content-Type: application/json" \
  -d '{"zone":"Test","severity":"high","issueType":"test","population":1000}'

# DELETE request
curl -X DELETE http://localhost:3000/api/reports/1234567890
```

---

## 🎯 Interview Questions & Answers

### **Q1: What is the difference between require() and import?**
**A:** `require()` is CommonJS syntax (Node.js default), `import` is ES6 modules. Our project uses `require()`.

### **Q2: Explain middleware in Express**
**A:** Functions that execute before route handlers. Example: `express.json()` parses JSON bodies. Custom middleware: `requestLogger`.

### **Q3: What is the difference between PUT and PATCH?**
**A:** PUT replaces entire resource, PATCH updates specific fields. Example in `server.js` lines 90-140.

### **Q4: How does file streaming work?**
**A:** Instead of loading entire file in memory, data is sent in chunks. See `/report-guide` route for implementation.

### **Q5: What is exception handling in Express?**
**A:** Try-catch in routes + global error handler middleware. See bottom of `server.js`.

---

## 🔗 Additional Resources

- **Node.js Docs:** https://nodejs.org/docs
- **Express Docs:** https://expressjs.com
- **NPM Registry:** https://npmjs.com

---

**Created for Backend Evaluation Project**
*CrisisBrain - Disaster Management System*
