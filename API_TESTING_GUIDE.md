# 🧪 API Testing Guide - CrisisBrain

## Quick Start

### 1. Start the Server
```bash
npm start
# Server will run on http://localhost:3000
```

### 2. Test with Browser (GET Requests Only)
Copy these URLs directly into your browser:

```
http://localhost:3000
http://localhost:3000/api/health
http://localhost:3000/api/disasters
http://localhost:3000/api/reports
http://localhost:3000/report-guide
```

### 3. Test with Postman/Thunder Client (All Methods)

---

## 📡 All API Endpoints

### ✅ 1. Health Check
**Purpose:** Check if server is running

```http
GET http://localhost:3000/api/health
```

**Response:**
```json
{
  "status": "ok",
  "message": "CrisisBrain backend is running",
  "time": "2026-03-08T10:30:00.000Z"
}
```

---

### 📖 2. Get All Reports
**Purpose:** Fetch all disaster reports

```http
GET http://localhost:3000/api/disasters
```

**With Filter (Query Parameter):**
```http
GET http://localhost:3000/api/disasters?severity=high
```

**Response:**
```json
{
  "count": 2,
  "reports": [
    {
      "id": 1234567890,
      "zone": "Coastal-East",
      "severity": "high",
      "issueType": "flood",
      "population": 5000,
      "notes": "Rising water levels",
      "createdAt": "2026-03-08T10:00:00.000Z"
    }
  ]
}
```

---

### 📄 3. Get Single Report by ID
**Purpose:** Fetch specific report

```http
GET http://localhost:3000/api/disasters/1234567890
```

**Response:**
```json
{
  "id": 1234567890,
  "zone": "Coastal-East",
  "severity": "high",
  "issueType": "flood",
  "population": 5000,
  "notes": "Rising water levels",
  "createdAt": "2026-03-08T10:00:00.000Z"
}
```

---

### ➕ 4. Create New Report (POST)
**Purpose:** Submit new disaster report

```http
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

**Response:**
```json
{
  "message": "Report submitted",
  "report": {
    "id": 1234567890,
    "zone": "Coastal-East",
    "severity": "high",
    "issueType": "flood",
    "population": 5000,
    "notes": "Rising water levels",
    "createdAt": "2026-03-08T10:00:00.000Z"
  }
}
```

**Validation Error Example:**
```json
{
  "message": "zone, severity, issueType and population are required"
}
```

---

### 🔄 5. Update Report (PUT)
**Purpose:** Replace entire report

```http
PUT http://localhost:3000/api/reports/1234567890
Content-Type: application/json

{
  "zone": "Coastal-East-Updated",
  "severity": "critical",
  "issueType": "flood",
  "population": 8000,
  "notes": "Situation worsening rapidly"
}
```

**Response:**
```json
{
  "message": "Report updated successfully",
  "report": {
    "id": 1234567890,
    "zone": "Coastal-East-Updated",
    "severity": "critical",
    "issueType": "flood",
    "population": 8000,
    "notes": "Situation worsening rapidly",
    "createdAt": "2026-03-08T10:00:00.000Z",
    "updatedAt": "2026-03-08T11:00:00.000Z"
  }
}
```

---

### ✏️ 6. Partial Update (PATCH)
**Purpose:** Update only specific fields

```http
PATCH http://localhost:3000/api/reports/1234567890
Content-Type: application/json

{
  "severity": "critical",
  "population": 10000
}
```

**Note:** Only sends changed fields, rest remain same

**Response:**
```json
{
  "message": "Report partially updated",
  "report": {
    "id": 1234567890,
    "zone": "Coastal-East",
    "severity": "critical",
    "issueType": "flood",
    "population": 10000,
    "notes": "Rising water levels",
    "createdAt": "2026-03-08T10:00:00.000Z",
    "updatedAt": "2026-03-08T12:00:00.000Z"
  }
}
```

---

### ❌ 7. Delete Report
**Purpose:** Remove report from system

```http
DELETE http://localhost:3000/api/reports/1234567890
```

**Response:**
```json
{
  "message": "Report deleted successfully",
  "deletedId": 1234567890
}
```

**Error if not found:**
```json
{
  "message": "Report not found"
}
```

---

### 🎯 8. Risk Zone Prediction
**Purpose:** Predict high-risk zones based on weather

```http
GET http://localhost:3000/api/risk-zones?rainfall=40&windSpeed=30&temperature=32
```

**Response:**
```json
{
  "weather": {
    "rainfall": 40,
    "windSpeed": 30,
    "temperature": 32
  },
  "prediction": {
    "totalZones": 3,
    "topZones": [
      {
        "zone": "Coastal-East",
        "score": 82.5,
        "riskLevel": "critical"
      },
      {
        "zone": "Mountain-North",
        "score": 65.2,
        "riskLevel": "high"
      }
    ]
  }
}
```

---

### 🚨 9. Generate Alert
**Purpose:** Create alert for specific zone

```http
POST http://localhost:3000/api/alerts/test
Content-Type: application/json

{
  "zone": "Coastal-East"
}
```

**Response:**
```json
{
  "alertId": "ALT-1234567890",
  "zone": "Coastal-East",
  "riskLevel": "critical",
  "score": 82.5,
  "advisory": "Send emergency warnings and activate rapid response protocol.",
  "createdAt": "2026-03-08T10:00:00.000Z"
}
```

---

### 🆘 10. Resource Suggestion
**Purpose:** Get resource recommendations

```http
POST http://localhost:3000/api/resources/suggest
Content-Type: application/json

{
  "selectedZones": [
    { "zone": "Coastal-East", "riskLevel": "critical" },
    { "zone": "Mountain-North", "riskLevel": "high" }
  ]
}
```

**Response:**
```json
{
  "suggestions": [
    {
      "zone": "Coastal-East",
      "riskLevel": "critical",
      "ambulances": 6,
      "rescueTeams": 5,
      "foodKits": 800
    },
    {
      "zone": "Mountain-North",
      "riskLevel": "high",
      "ambulances": 4,
      "rescueTeams": 3,
      "foodKits": 500
    }
  ]
}
```

---

### 🎮 11. Run Simulation
**Purpose:** Test emergency scenarios

```http
POST http://localhost:3000/api/simulate
Content-Type: application/json

{
  "scenario": "flood-drill",
  "zones": ["Zone-A", "Zone-B", "Zone-C"]
}
```

**Response:**
```json
{
  "scenario": "flood-drill",
  "zones": ["Zone-A", "Zone-B", "Zone-C"],
  "estimatedResponseMinutes": 41,
  "status": "simulation-ready",
  "note": "Use this output to demonstrate emergency simulation mode."
}
```

---

## 🧪 Testing with cURL (Command Line)

### Health Check
```bash
curl http://localhost:3000/api/health
```

### Get All Reports
```bash
curl http://localhost:3000/api/disasters
```

### Create Report
```bash
curl -X POST http://localhost:3000/api/reports \
  -H "Content-Type: application/json" \
  -d '{
    "zone": "Test-Zone",
    "severity": "medium",
    "issueType": "earthquake",
    "population": 3000,
    "notes": "Minor tremors reported"
  }'
```

### Update Report
```bash
curl -X PUT http://localhost:3000/api/reports/1234567890 \
  -H "Content-Type: application/json" \
  -d '{
    "zone": "Test-Zone-Updated",
    "severity": "high",
    "issueType": "earthquake",
    "population": 5000,
    "notes": "Tremors intensifying"
  }'
```

### Delete Report
```bash
curl -X DELETE http://localhost:3000/api/reports/1234567890
```

---

## 🧪 Testing with PowerShell (Windows)

### Health Check
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/health" -Method Get
```

### Create Report
```powershell
$body = @{
    zone = "Test-Zone"
    severity = "high"
    issueType = "flood"
    population = 2000
    notes = "Test report"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/reports" -Method Post -Body $body -ContentType "application/json"
```

### Delete Report
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/reports/1234567890" -Method Delete
```

---

## 📋 Postman Collection

### Import this JSON into Postman:

```json
{
  "info": {
    "name": "CrisisBrain API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Health Check",
      "request": {
        "method": "GET",
        "url": "http://localhost:3000/api/health"
      }
    },
    {
      "name": "Get All Reports",
      "request": {
        "method": "GET",
        "url": "http://localhost:3000/api/disasters"
      }
    },
    {
      "name": "Create Report",
      "request": {
        "method": "POST",
        "url": "http://localhost:3000/api/reports",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"zone\": \"Coastal-East\",\n  \"severity\": \"high\",\n  \"issueType\": \"flood\",\n  \"population\": 5000,\n  \"notes\": \"Rising water levels\"\n}"
        }
      }
    },
    {
      "name": "Update Report",
      "request": {
        "method": "PUT",
        "url": "http://localhost:3000/api/reports/1234567890",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"zone\": \"Coastal-East\",\n  \"severity\": \"critical\",\n  \"issueType\": \"flood\",\n  \"population\": 8000,\n  \"notes\": \"Situation critical\"\n}"
        }
      }
    },
    {
      "name": "Delete Report",
      "request": {
        "method": "DELETE",
        "url": "http://localhost:3000/api/reports/1234567890"
      }
    }
  ]
}
```

---

## 🎯 Status Codes Reference

| Code | Meaning | Example |
|------|---------|---------|
| 200 | OK | Successful GET, PUT, PATCH, DELETE |
| 201 | Created | Successful POST (new resource created) |
| 400 | Bad Request | Missing required fields |
| 404 | Not Found | Report ID doesn't exist |
| 500 | Server Error | Database error, file system error |

---

## ⚠️ Common Errors

### Error 1: Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::3000
```
**Solution:**
```bash
# Find and kill the process
Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess | Stop-Process -Force
```

### Error 2: Cannot POST/PUT/DELETE from Browser
**Solution:** Use Postman, Thunder Client, or curl for POST/PUT/DELETE requests

### Error 3: 404 Route Not Found
**Solution:** Check the URL spelling and method (GET/POST/etc.)

### Error 4: 400 Bad Request
**Solution:** Check that all required fields are provided in JSON body

---

## 🎓 Testing Checklist for Exam

- [ ] Start server successfully
- [ ] Test health check endpoint
- [ ] Create a new report (POST)
- [ ] View all reports (GET)
- [ ] View single report by ID (GET)
- [ ] Update a report (PUT)
- [ ] Partially update a report (PATCH)
- [ ] Delete a report (DELETE)
- [ ] Test query parameters (filter by severity)
- [ ] Test risk prediction
- [ ] Test alert generation
- [ ] Access frontend at http://localhost:3000
- [ ] Stream file at /report-guide
- [ ] Test 404 error (invalid route)
- [ ] Test 400 error (missing fields)

---

**Happy Testing! 🚀**
