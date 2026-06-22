
# Micro-Lending Risk Assessment Engine

A precision-grade fintech underwriting and transaction aggregation engine built with Node.js, TypeScript, and Express. This system models a Central Bank-compliant digital credit scoring infrastructure designed to calculate merchant lending ceilings (Business Cash Advances) based on real-time transaction velocity, frequency, and volume metrics while defending against floating-point mathematical pitfalls.

##  Core Features

- **Precision Financial Ledger Architecture:** Avoids native JavaScript floating-point binary errors (`0.1 + 0.2`) by executing transactional currency parsing using exact integer-scaled processing patterns.
- **Dynamic Underwriting & Risk Evaluation:** Aggregates a rolling history of merchant transactions to determine dynamic cash advance limits (10% of total volume) and algorithmic interest rate pricing brackets based on frequency tiers.

- **Modular Production Layout:** Built using modern TypeScript clean-architecture separations (Services, Controllers, Routes, and Config).

- **Comprehensive Automated Test Coverage:** Driven by a rigorous Jest integration and unit testing suite mapping boundary thresholds, failed statuses, and exact fractional precision integrity checks.

---

## Architecture & Tech Stack

- **Runtime Environment:** Node.js v18+
- **Language Compiler:** TypeScript v6+
- **Web Application Framework:** Express.js v5+
- **Development Tooling:** `ts-node-dev` (hot-reloading runner)
- **Automated Testing Suite:** Jest + `ts-jest`


## 🏁 Getting Started

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed on your machine.

### 2. Installation
Clone this repository to your local system and navigate to the root directory:
```bash
git clone [https://github.com/CM-Mike/micro-lending-engine.git](https://github.com/CM-Mike/micro-lending-engine.git)
cd micro-lending-engine

Install all production dependencies and typed development tools:

```bash
npm install

```

### 3. Environment Variables

Create a `.env` file at the root of the project to customize your listening channels:

```env
PORT=3000
NODE_ENV=development

```

### 4. Running the Development Server

Execute the hot-reloading pipeline script:

```bash
npm run dev

The console will initialize and verify the listening channel:

```text
=============================================
🚀 Micro-Lending Engine Operational
🌐 Running in Mode: development
🔌 Listening on Port: http://localhost:3000
=============================================

## 🧪 Automated Testing Matrix

The project implements a strict automated Quality Assurance workflow to guarantee mathematical calculation boundaries remain secure.

To execute the automated test suites using Jest's reactive watch monitor, run:

```bash
npm run test

```

### Verified Test Categories:

* **Fractional Precision Integrity:** Validates that multiple complex decimal inputs are summed precisely down to minor decimal digits without memory leaks.
* **Eligibility Volume Safeguards:** Confirms that merchants attempting to poll evaluation metrics below the baseline structural thresholds are blocked dynamically from systemic exposure.
* **Algorithmic Rate Tiering:** Tests that high-frequency merchant profiles correctly trigger optimized operational risk discounts on interest percentage calculations.

--
## 🛣️ API Documentation Map

### 1. System Health Status

* **Endpoint:** `GET /health`
* **Description:** Basic infrastructure orchestration visibility check.
* **Response Format:**
```json
{
  "status": "UP",
  "timestamp": "2026-06-22T11:42:00.000Z"
}


### 2. Evaluate Merchant Credit Score

* **Endpoint:** `GET /api/v1/credit-score/:merchantId`
* **Description:** Analyzes transactional activity stream states to output dynamic lending caps.
* **Response Format (Eligible Merchant Profile):**
```json
{
  "merchantId": "8742",
  "calculatedAt": "2026-06-22T11:42:05.000Z",
  "data": {
    "rolling60DayVolume": 19500.5,
    "averageDailyVelocity": 325.01,
    "transactionFrequency": 3,
    "preQualifiedLimit": 1950.05,
    "interestRate": 12,
    "eligible": true
  }
}

```



}
