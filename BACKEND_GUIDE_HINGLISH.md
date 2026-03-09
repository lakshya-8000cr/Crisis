# 🚀 CrisisBrain Backend - Easy Explanation (Hinglish)

## 📖 Complete Syllabus Implementation Guide

---

## 🎯 Lecture 1-4: Client-Server Architecture

### **Yeh Kya Hai?**

**Simple Terms Mein:**
- **Client** = Tumhara browser (jo frontend dikhata hai)
- **Server** = Backend code (jo data process karta hai)
- **Communication** = HTTP requests/responses ke through

**Example:**
```
1. User form fill karta hai (Client side - index.html)
2. Submit button click → POST request server ko jati hai
3. Server data process karta hai (server.js)
4. Data save hota hai (reports.json file mein)
5. Response wapis client ko (Success message)
```

**CrisisBrain Mein:**
- Frontend: `public/index.html` + `public/app.js`
- Backend: `server.js`
- Database: `data/reports.json` (file-based)

---

## 🎯 Lecture 5-8: File Handling & NPM

### **1. Package.json Kya Hai?**

```json
{
  "name": "dis",
  "scripts": {
    "start": "node server.js",              // Main Express server chalu karo
    "start:http": "node basic-http-server.js"  // HTTP module server chalu karo
  },
  "dependencies": {
    "express": "^5.2.1"    // NPM se install kiya hua package
  }
}
```

**Kaise Use Karein:**
```bash
npm start              # Express server chalu
npm run start:http     # HTTP module server chalu
```

### **2. File Handling - `dataStore.js` Module**

**Yeh File Kya Karti Hai?**
- Reports ko JSON file mein save karna
- Reports ko read karna
- Reports ko update/delete karna

**Key Functions:**

#### **A. File Check Karo (ensureStore)**
```javascript
async function ensureStore() {
  try {
    await fs.access(storePath);  // Check karo file exist karti hai?
  } catch (error) {
    // File nahi hai, toh create karo
    await fs.writeFile(storePath, JSON.stringify({ reports: [] }));
  }
}
```

#### **B. File Se Data Read Karo**
```javascript
async function readStore() {
  const raw = await fs.readFile(storePath, "utf-8");  // File read karo
  return JSON.parse(raw);  // String ko object mein convert karo
}
```

#### **C. File Mein Data Write Karo**
```javascript
async function writeStore(data) {
  // Object ko JSON string bana ke file mein likho
  await fs.writeFile(storePath, JSON.stringify(data, null, 2));
}
```

**Flow:**
```
1. User form submit karta hai
2. addReport() function call hota hai
3. readStore() → file se current data le aao
4. New report add karo array mein
5. writeStore() → updated data file mein save karo
```

---

## 🎯 Lecture 9-12: Node.js Advantages & Disadvantages

### **Advantages (Fayde)**

#### **1. JavaScript Har Jagah** 🌐
```
Frontend mein bhi JavaScript → app.js
Backend mein bhi JavaScript → server.js
Same language dono jagah!
```

#### **2. Fast & Non-Blocking** ⚡
```javascript
// Multiple requests ek saath handle ho sakti hain
app.get("/api/disasters", async (req, res) => {
  const reports = await getReports();  // Non-blocking operation
  res.json(reports);
});
```
**Matlab:** Ek request wait nahi karti dusri request ke liye

#### **3. NPM - Bahut Saare Packages** 📦
```bash
npm install express    # Web framework
npm install cors       # Cross-origin requests
npm install mongoose   # MongoDB driver
```
20 lakh+ packages available!

#### **4. Real-Time Apps Ke Liye Best** 🔄
- Chat applications
- Live notifications
- Crisis reporting jaise hamare app mein

### **Disadvantages (Nuksan)**

#### **1. CPU-Heavy Tasks Ke Liye Achha Nahi** ❌
```
Bad for: Image processing, video encoding, complex calculations
Good for: API servers, real-time apps, I/O operations
```

#### **2. Callback Hell (Purane Code Mein)** 😵
```javascript
// Bura tarika (avoid karo)
fs.readFile(path, (err, data) => {
  JSON.parse(data, (err, obj) => {
    processData(obj, (err, result) => {
      // Bahut nesting 😫
    });
  });
});

// Achha tarika (use karo)
const data = await fs.readFile(path);
const obj = JSON.parse(data);
const result = await processData(obj);
```

---

## 🎯 Lecture 13-16: HTTP Module (basic-http-server.js)

### **Native HTTP Module Kya Hai?**

Express ya koi framework USE NAHI kiya. Seedha Node.js ka built-in HTTP module use kiya.

### **Basic Server Banana**

```javascript
const http = require("http");  // Built-in module (install ki zarurat nahi)

const server = http.createServer((req, res) => {
  // Yahan requests handle karo
  console.log(req.method);  // GET, POST, etc.
  console.log(req.url);     // /api/info, etc.
});

server.listen(4000, () => {
  console.log("Server port 4000 pe chal raha hai");
});
```

### **Different Routes Banana**

#### **GET Request**
```javascript
if (req.method === "GET" && req.url === "/api/info") {
  // Response headers set karo
  res.writeHead(200, { "Content-Type": "application/json" });
  
  // Data send karo
  res.end(JSON.stringify({ message: "API info" }));
}
```

#### **POST Request (Body Parse Karna)**
```javascript
if (req.method === "POST" && req.url === "/api/submit") {
  let body = "";
  
  // Data chunks mein aata hai, collect karo
  req.on("data", (chunk) => {
    body += chunk.toString();
  });
  
  // Jab pura data aa jaye
  req.on("end", () => {
    const data = JSON.parse(body);  // String ko object banao
    res.end(JSON.stringify({ received: data }));
  });
}
```

### **Query Parameters Handle Karna**

```javascript
const url = require("url");

const parsedUrl = url.parse(req.url, true);
const pathname = parsedUrl.pathname;  // /api/data
const query = parsedUrl.query;        // { name: "John", age: "25" }

// Example: /api/data?name=John&age=25
console.log(query.name);  // "John"
console.log(query.age);   // "25"
```

### **File Streaming**

```javascript
if (req.url === "/file/sample.txt") {
  const filePath = path.join(__dirname, "data", "sample.txt");
  const stream = fs.createReadStream(filePath);
  
  res.writeHead(200, { "Content-Type": "text/plain" });
  stream.pipe(res);  // File ko directly response mein bhej do
}
```

### **Module System**

```javascript
// Built-in modules (kharid ne ki zarurat nahi)
const http = require("http");
const fs = require("fs");
const path = require("path");

// NPM se install kiye hue modules
const express = require("express");  // Pehle: npm install express

// Apne banaye hue modules
const { getReports } = require("./src/modules/dataStore");
```

**Kaise Test Karein:**
```bash
node basic-http-server.js
# Browser mein: http://localhost:4000
```

---

## 🎯 Lecture 17-20: Express Framework

### **Express Kyun Use Karte Hain?**

**Native HTTP Module:**
```javascript
// Bahut lambi code
if (req.method === "GET" && req.url === "/api/data") {
  // Handle request
}
```

**Express Framework:**
```javascript
// Simple aur clean
app.get("/api/data", (req, res) => {
  res.json({ message: "Success" });
});
```

### **Express Setup**

```javascript
const express = require("express");
const app = express();  // Express app banao

// Middleware lagao
app.use(express.json());  // JSON body parse karo
app.use(express.static("public"));  // Static files serve karo

// Routes banao
app.get("/", (req, res) => {
  res.send("Hello World");
});

// Server start karo
app.listen(3000, () => {
  console.log("Server port 3000 pe chal raha");
});
```

### **Middleware Kya Hai?**

**Concept:**
```
Request → Middleware 1 → Middleware 2 → Route Handler → Response
```

Middleware = Functions jo request se pehle execute hote hain

**Example:**

```javascript
// Middleware 1: Logger (har request log karo)
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();  // Agle middleware/route ko call karo
});

// Middleware 2: JSON Parser
app.use(express.json());

// Route Handler
app.post("/api/reports", (req, res) => {
  console.log(req.body);  // JSON already parsed hai
  res.json({ success: true });
});
```

**Real Example - Logger Middleware:**
```javascript
// logger.js file mein
function requestLogger(req, res, next) {
  const now = new Date().toISOString();
  console.log(`[${now}] ${req.method} ${req.originalUrl}`);
  next();  // Important: next() call karo warna request hang hogi
}

// server.js mein use karo
app.use(requestLogger);
```

---

## 🎯 Lecture 21-24: Routing Methods & Error Handling

### **1. CRUD Operations (Create, Read, Update, Delete)**

#### **GET - Data Read Karo** 📖
```javascript
// Sari reports le aao
app.get("/api/disasters", async (req, res) => {
  const reports = await getReports();
  res.json({ reports });
});

// Ek specific report le aao
app.get("/api/disasters/:id", async (req, res) => {
  const id = req.params.id;  // URL se ID nikalo
  const report = await getReportById(id);
  res.json(report);
});
```

**Test Kaise Karein:**
```
Browser mein: http://localhost:3000/api/disasters
Ya: http://localhost:3000/api/disasters/1234567890
```

#### **POST - Naya Data Create Karo** ➕
```javascript
app.post("/api/reports", async (req, res) => {
  const { zone, severity, issueType, population } = req.body;
  
  // Validation
  if (!zone || !severity) {
    return res.status(400).json({ error: "Required fields missing" });
  }
  
  // Database mein save karo
  const report = await addReport({ zone, severity, issueType, population });
  
  // 201 = Created status code
  res.status(201).json({ message: "Report created", report });
});
```

**Test Kaise Karein (Postman):**
```
POST http://localhost:3000/api/reports
Body (JSON):
{
  "zone": "Coastal-East",
  "severity": "high",
  "issueType": "flood",
  "population": 5000
}
```

#### **PUT - Pura Data Update Karo** 🔄
```javascript
app.put("/api/reports/:id", async (req, res) => {
  const id = req.params.id;
  const { zone, severity, issueType, population } = req.body;
  
  // Report exist karta hai check karo
  const existing = await getReportById(id);
  if (!existing) {
    return res.status(404).json({ error: "Report not found" });
  }
  
  // Pura data replace karo
  const updated = await updateReport(id, { zone, severity, issueType, population });
  res.json({ message: "Updated", report: updated });
});
```

#### **PATCH - Kuch Fields Update Karo** ✏️
```javascript
app.patch("/api/reports/:id", async (req, res) => {
  const id = req.params.id;
  const updates = req.body;  // Sirf changed fields
  
  // Only provided fields update hoti hain
  const report = await updateReport(id, updates);
  res.json({ report });
});
```

**PUT vs PATCH Example:**
```javascript
// PUT - Pura data chahiye
{
  "zone": "Coastal-East",
  "severity": "critical",
  "issueType": "flood",
  "population": 8000
}

// PATCH - Sirf jo change karni hai
{
  "severity": "critical"  // Baaki fields same rahenge
}
```

#### **DELETE - Data Delete Karo** ❌
```javascript
app.delete("/api/reports/:id", async (req, res) => {
  const id = req.params.id;
  
  // Check karo report hai ya nahi
  const existing = await getReportById(id);
  if (!existing) {
    return res.status(404).json({ error: "Report not found" });
  }
  
  await deleteReport(id);
  res.json({ message: "Deleted successfully" });
});
```

### **2. Route Parameters**

#### **URL Parameters**
```javascript
app.get("/api/disasters/:id", (req, res) => {
  const id = req.params.id;
  // URL: /api/disasters/123 → id = "123"
});
```

#### **Query Parameters**
```javascript
app.get("/api/disasters", (req, res) => {
  const severity = req.query.severity;
  const zone = req.query.zone;
  // URL: /api/disasters?severity=high&zone=North
  // severity = "high", zone = "North"
});
```

### **3. Static Files Serve Karna**

```javascript
// public folder ko serve karo
app.use(express.static(path.join(__dirname, "public")));

// Ab yeh sab automatically accessible:
// http://localhost:3000/index.html
// http://localhost:3000/style.css
// http://localhost:3000/app.js
```

### **4. File Streaming (Important!)**

**Normal Way:**
```javascript
// Puri file memory mein load ho jayegi (bad for large files)
const data = await fs.readFile(filePath);
res.send(data);
```

**Streaming Way:**
```javascript
// File chunks mein send hogi (memory efficient)
app.get("/report-guide", (req, res) => {
  const filePath = path.join(__dirname, "public", "report-guide.html");
  const stream = fs.createReadStream(filePath);
  
  res.setHeader("Content-Type", "text/html");
  stream.pipe(res);  // Stream ko directly response mein pipe karo
  
  // Error handling
  stream.on("error", (err) => {
    res.status(500).send("File read error");
  });
});
```

**Streaming Ke Fayde:**
- Large files ke liye achha
- Memory efficient
- User ko data jaldi milna shuru ho jata hai

### **5. Exception Handling (Error Handling)**

#### **Try-Catch in Routes**
```javascript
app.get("/api/disasters", async (req, res, next) => {
  try {
    const reports = await getReports();
    res.json({ reports });
  } catch (error) {
    next(error);  // Error handler ko bhej do
  }
});
```

#### **404 Handler (Route Nahi Mila)**
```javascript
// Yeh sab routes ke baad likho
app.use((req, res) => {
  res.status(404).json({ 
    error: "Route not found",
    path: req.originalUrl,
    suggestion: "Check API documentation"
  });
});
```

#### **Global Error Handler**
```javascript
// Sabse last mein likho
app.use((err, req, res, next) => {
  // Error log karo
  console.error("Error:", err.message);
  console.error("Path:", req.originalUrl);
  
  // Response bhejo
  res.status(500).json({
    error: "Internal server error",
    message: err.message,
    timestamp: new Date().toISOString()
  });
});
```

**Error Flow:**
```
Route → Error occurs → catch(error) → next(error) → Global Error Handler → Response
```

---

## 🔥 Complete Testing Guide

### **1. Browser Mein Test Karo**

```
http://localhost:3000              # Frontend page
http://localhost:3000/api/health   # Health check
http://localhost:3000/api/disasters # Reports list
```

### **2. Postman/Thunder Client Mein Test Karo**

#### **GET Request**
```
GET http://localhost:3000/api/disasters
```

#### **POST Request**
```
POST http://localhost:3000/api/reports
Headers: Content-Type: application/json
Body:
{
  "zone": "Test-Zone",
  "severity": "high",
  "issueType": "flood",
  "population": 2000
}
```

#### **PUT Request**
```
PUT http://localhost:3000/api/reports/1234567890
Body:
{
  "zone": "Updated-Zone",
  "severity": "critical",
  "issueType": "flood",
  "population": 5000
}
```

#### **DELETE Request**
```
DELETE http://localhost:3000/api/reports/1234567890
```

### **3. Command Line Se (curl)**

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

## 📁 File Structure Samajho

```
Crisis/
│
├── server.js                    # Main Express server (Lectures 17-24)
│   ├── Routes define kiye
│   ├── Middleware use kiye
│   └── Error handling hai
│
├── basic-http-server.js         # HTTP module server (Lectures 13-16)
│   ├── Native HTTP module use kiya
│   ├── Manual routing
│   └── Manual body parsing
│
├── package.json                 # Project configuration
│   ├── Dependencies list
│   └── Scripts (npm start, etc.)
│
├── data/
│   └── reports.json             # File-based database
│
├── public/                      # Frontend files (static)
│   ├── index.html               # Main page
│   ├── app.js                   # Client JavaScript
│   ├── style.css                # Styling
│   └── report-guide.html        # Documentation page
│
└── src/modules/                 # Backend modules
    ├── dataStore.js             # File operations (CRUD)
    ├── riskEngine.js            # Business logic
    ├── alertEngine.js           # Alert generation
    └── logger.js                # Request logging
```

---

## 🎯 Syllabus Coverage (Sab Topics Cover Hain)

### ✅ Lectures 1-4
- Client-Server architecture explained
- Request-Response cycle
- CrisisBrain architecture

### ✅ Lectures 5-8
- File handling (`dataStore.js` mein)
- `fs` module use kiya
- JSON file mein data save/read

### ✅ Lectures 9-12
- Node.js advantages documented
- Disadvantages explained
- JavaScript ecosystem

### ✅ Lectures 13-16
- HTTP module (`basic-http-server.js`)
- Native endpoint creation
- Module system (`require`, `module.exports`)
- NPM packages

### ✅ Lectures 17-20
- Express framework (`server.js`)
- Middleware concept
- Routing simplified

### ✅ Lectures 21-24
- All HTTP methods (GET, POST, PUT, DELETE, PATCH)
- Route parameters (`:id`, query params)
- Static files serving
- File streaming (`/report-guide`)
- Exception handling (404, 500 errors)

---

## 🚀 Server Kaise Chalayein

### **Option 1: Express Server (Main)**
```bash
npm start
# Ya
node server.js
```
**URL:** `http://localhost:3000`

### **Option 2: HTTP Module Server**
```bash
npm run start:http
# Ya
node basic-http-server.js
```
**URL:** `http://localhost:4000`

---

## 💡 Important Points (Yaad Rakhna)

### **1. Async/Await Hamesha Use Karo**
```javascript
// Good ✅
async function getData() {
  const data = await fs.readFile(path);
  return data;
}

// Bad ❌
function getData() {
  fs.readFile(path, (err, data) => {
    // Callback hell
  });
}
```

### **2. Error Handling Zaruri Hai**
```javascript
// Hamesha try-catch use karo
app.get("/api/data", async (req, res, next) => {
  try {
    const data = await getData();
    res.json(data);
  } catch (error) {
    next(error);  // Error handler ko bhejo
  }
});
```

### **3. Status Codes Sahi Use Karo**
```javascript
res.status(200).json({ ... })   // Success
res.status(201).json({ ... })   # Created
res.status(400).json({ ... })   // Bad Request (client ki galti)
res.status(404).json({ ... })   // Not Found
res.status(500).json({ ... })   // Server Error (server ki galti)
```

### **4. Modules Properly Export/Import Karo**
```javascript
// Export (module.exports)
module.exports = { functionName };

// Import (require)
const { functionName } = require("./module");
```

---

## 🎓 Exam/Viva Questions

**Q1: Client-Server architecture kya hai?**
**A:** Client request bhejta hai, server process karke response deta hai. Example: Browser (client) form submit karta hai, Node.js server (server) data save karke success message deta hai.

**Q2: Middleware kya hota hai?**
**A:** Functions jo request aur route handler ke beech mein execute hote hain. Example: `express.json()` body ko parse karta hai, `requestLogger` har request log karta hai.

**Q3: PUT aur PATCH mein kya fark hai?**
**A:** PUT pura resource replace karta hai (sare fields chahiye), PATCH sirf kuch fields update karta hai.

**Q4: File streaming kyu use karte hain?**
**A:** Large files ke liye memory efficient hai, data chunks mein send hota hai, user ko jaldi data milna shuru hota hai.

**Q5: Error handling kaise karte hain?**
**A:** Try-catch routes mein, global error handler middleware last mein, 404 handler unknown routes ke liye.

---

**Made with ❤️ for Backend Students**
*Ab exam mein full marks aayenge! 🎉*
