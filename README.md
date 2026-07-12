<div align="center">

# 🚀 GrowEasy AI CSV Importer

### 🤖 AI-Powered CRM Data Import & Intelligent Field Mapping System

A modern Full-Stack AI application that intelligently converts raw CSV lead files into standardized CRM records using **Groq Llama 3.3 70B**, Prompt Engineering, Batch Processing, and Backend Validation.

---

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss)
![Groq AI](https://img.shields.io/badge/Groq-AI-orange?style=for-the-badge)

</div>

---

# 🌐 Live Demo

## 🎨 Frontend

👉 https://groweasy-ai-importer-g5ab3tgla-amruthas-projects-49a4372d.vercel.app/

## ⚙️ Backend API

👉 https://groweasy-ai-importer-zwr3.onrender.com

## 💻 GitHub Repository

👉 https://github.com/p5amruta/groweasy-ai-importer

---

# 📖 Project Overview

Modern organizations receive customer leads from multiple marketing platforms such as Google Ads, Facebook Ads, Property Portals, CRM Exports, Excel Sheets, and Third-party Vendors.

Every platform exports CSV files with completely different structures.

For example,

| Platform | Customer Name Column |
|------------|----------------------|
| Google Ads | Full Name |
| Facebook | Customer Name |
| CRM Export | Contact |
| Excel | Name |
| Vendor | Lead Name |

Although every column represents the same information, traditional CRM importers require users to manually map every column before importing.

This process becomes:

- Time-consuming
- Error-prone
- Difficult for non-technical users
- Repetitive for every CSV upload

---

# 💡 Solution

GrowEasy AI CSV Importer completely eliminates manual mapping.

Instead of manually selecting CRM fields, the application uses **Groq Llama 3.3 70B** to understand the uploaded CSV semantically.

The AI automatically:

- Reads uploaded CSV
- Understands column meanings
- Maps fields into CRM Schema
- Cleans inconsistent values
- Validates records
- Removes invalid entries
- Displays structured CRM-ready JSON

The result is a faster, smarter, and highly scalable import workflow.

---

# 🎯 Objectives

✔ Eliminate manual CSV mapping

✔ Improve import accuracy

✔ Reduce repetitive work

✔ Handle multiple CSV formats

✔ Validate CRM records

✔ Build a modern AI-assisted import workflow

---

# ✨ Key Features

## 📂 Smart CSV Upload

- Drag & Drop Upload
- Browse File Support
- CSV File Validation
- Maximum File Size Validation
- Instant Upload Feedback

---

## 👀 CSV Preview

Before processing begins,

Users can

- Preview uploaded records
- Verify column names
- Verify row count
- Confirm import

This prevents accidental imports.

---

## 🤖 AI Field Mapping

Powered by

**Groq Llama 3.3 70B**

The AI automatically understands

- Customer Name
- Email
- Phone Number
- Company
- Lead Status
- Notes
- Data Source

without requiring manual configuration.

---

## ⚡ Batch Processing

Large CSV files are divided into batches.

Benefits include

- Faster processing
- Better scalability
- Lower AI token usage
- Improved reliability
- Easier error recovery

---

## 🛡 Backend Validation

Every AI generated record passes through backend validation.

Validation includes

- Email Validation
- Phone Number Cleaning
- CRM Status Validation
- Data Source Validation
- Date Validation
- Skip Empty Records

---

## 📊 Results Dashboard

Displays

- Parsed Records
- Imported Records
- Skipped Records
- Failed Batches
- Search Imported Records

---

# 🏗 System Architecture

```text
                 User

                  │

                  ▼

          Upload CSV File

                  │

                  ▼

          CSV Preview Screen

                  │

                  ▼

        AI Processing Screen

                  │

                  ▼

         Batch Processing

                  │

                  ▼

        Groq Llama 3.3 API

                  │

                  ▼

      Structured CRM JSON

                  │

                  ▼

     Backend Validation

                  │

                  ▼

       Results Dashboard
```

---

# 🧠 AI Processing Workflow

```text
CSV Upload

      │

      ▼

CSV Parser

      │

      ▼

Batch Processor

      │

      ▼

Prompt Engineering

      │

      ▼

Groq AI

      │

      ▼

Structured JSON

      │

      ▼

Validation Layer

      │

      ▼

Results Dashboard
```

---

# ⚙ Tech Stack

## 🎨 Frontend

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Framer Motion
- React Dropzone
- PapaParse
- Lucide React

---

## ⚙ Backend

- Node.js
- Express.js
- Multer
- csv-parser
- dotenv
- CORS

---

## 🤖 AI

- Groq SDK
- Llama 3.3 70B Versatile
- Prompt Engineering
---

# 📁 Project Structure

```text
groweasy-ai-importer
│
├── app/
│
├── backend/
│   ├── controllers/
│   ├── prompts/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── validators/
│   ├── uploads/
│   ├── package.json
│   └── server.js
│
├── components/
│   ├── layout/
│   ├── mapping/
│   ├── preview/
│   ├── providers/
│   ├── result/
│   ├── ui/
│   └── upload/
│
├── services/
│
├── public/
│
├── screenshots/
│   ├── upload.png
│   ├── preview.png
│   ├── processing.png
│   └── results.png
│
├── package.json
│
└── README.md
```

---

# 📸 Application Screenshots

> Create a folder named **screenshots** in your project root and place your screenshots inside it.

```
groweasy-ai-importer
│
└── screenshots
      ├── upload.png
      ├── preview.png
      ├── processing.png
      └── results.png
```

---

## 🚀 Upload Page

<p align="center">
<img src="./screenshots/upload.png" width="900"/>
</p>

---

## 👀 CSV Preview

<p align="center">
<img src="./screenshots/preview.png" width="900"/>
</p>

---

## 🤖 AI Processing

<p align="center">
<img src="./screenshots/processing.png" width="900"/>
</p>

---

## 📊 Results Dashboard

<p align="center">
<img src="./screenshots/results.png" width="900"/>
</p>

---

# 🚀 Installation Guide

## Clone Repository

```bash
git clone https://github.com/p5amruta/groweasy-ai-importer.git
```

Move into the project

```bash
cd groweasy-ai-importer
```

---

## Frontend Setup

Install dependencies

```bash
npm install
```

Run Development Server

```bash
npm run dev
```

Application runs on

```
http://localhost:3000
```

---

## Backend Setup

Move into backend folder

```bash
cd backend
```

Install dependencies

```bash
npm install
```

Start Backend

```bash
npm start
```

Backend runs on

```
http://localhost:5000
```

---

# 🔑 Environment Variables

## Backend

Create

```
backend/.env
```

Add

```env
GROQ_API_KEY=YOUR_GROQ_API_KEY
```

---

## Frontend

Create

```
.env.local
```

Add

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

For Production

```env
NEXT_PUBLIC_API_URL=https://groweasy-ai-importer-zwr3.onrender.com
```

---

# 🔍 Validation Rules

Every AI generated record is validated before importing.

Validation includes

✅ Email Format Validation

✅ Phone Number Cleaning

✅ CRM Status Validation

✅ Data Source Validation

✅ Date Validation

✅ Skip Empty Records

✅ Remove Invalid Records

---

# 📦 Batch Processing

To improve scalability and reduce AI token usage, uploaded CSV files are automatically divided into batches.

Each batch is processed independently.

Benefits

- Faster AI Response
- Better Error Recovery
- Reduced Token Usage
- Improved Performance
- Supports Large CSV Files

---

# 📈 Results Dashboard

The application provides detailed import statistics.

It displays

- Total Parsed Records
- Successfully Imported Records
- Skipped Records
- Failed Batches
- Search Imported Records
- CRM Ready JSON

---

# 🚀 Deployment

## Frontend

Hosted on

**Vercel**

🔗 https://groweasy-ai-importer-g5ab3tgla-amruthas-projects-49a4372d.vercel.app/

---

## Backend

Hosted on

**Render**

🔗 https://groweasy-ai-importer-zwr3.onrender.com

---

# 🧪 Testing

The application has been tested for

- CSV Upload
- CSV Preview
- AI Mapping
- Backend Validation
- Batch Processing
- Invalid Records
- Responsive Design

---

# 🔮 Future Enhancements

- Authentication
- Database Integration
- Import History
- Analytics Dashboard
- Background Queue Processing
- Multiple File Upload
- Role Based Access
- AI Confidence Score
- Real-Time Progress Tracking

---

# 💼 Why This Project?

This project demonstrates practical implementation of modern AI-powered data processing using Large Language Models.

It combines Frontend Development, Backend APIs, Prompt Engineering, Data Validation, Batch Processing, and Modern UI/UX into a complete real-world application.

The project showcases problem-solving skills, software architecture, scalable backend design, and AI integration suitable for production-level CRM workflows.

---

# 👩‍💻 Developer

## Amruta Panangipalli

**B.Tech Computer Science Engineering (AI & DS)**


## GitHub

https://github.com/p5amruta

---

# 📄 License

This project was developed as part of the **GrowEasy AI CSV Importer Assignment**.

---
