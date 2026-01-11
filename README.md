# ⚡ InnoVites-AI — AI-Driven LV Cable Design Validation
🔍 *Gen AI • Engineering Standards • Gemini API • React • Cable Design Validation*

## 🚀 Tech Stack & Domains
![LLM](https://img.shields.io/badge/LLM-Gemini%203%20Flash%20Preview-brightgreen)
![Frontend](https://img.shields.io/badge/UI-React%20JS-blue)
![AI](https://img.shields.io/badge/Domain-Generative%20AI-purple)
![Engineering](https://img.shields.io/badge/Domain-Electrical%20Engineering-orange)
![Standards](https://img.shields.io/badge/Standards-IEC%2060502--1%20%26%2060228-navy)

---

## 📘 Overview
**InnoVites-AI** is an **AI-powered cable design validation system** for low-voltage (LV) power cables.

The application validates cable design specifications against **IEC 60502-1** and **IEC 60228** using **AI reasoning**, not hard-coded rule engines. Engineers can submit cable data and instantly receive **PASS / FAIL / WARN** results with explanations and confidence scores.

---

## 🎯 Problem Statement
LV cable design engineers typically enter cable specifications such as:

> *IEC 60502-1, 0.6/1 kV, Cu, Class 2, 10 mm², PVC, tᵢ = 1.0 mm*

They then manually verify each parameter against IEC standards. This process is:

- Time-consuming  
- Error-prone  
- Highly dependent on senior engineer experience  

Manual validation slows down design cycles and increases the risk of non-compliant designs.

---

## 🎯 Project Objective
The objective of this project is to evaluate **AI-based engineering standards validation**, instead of relying on traditional deterministic rule engines.

The system must:
- Accept cable design data as **JSON or semi-free-text**
- Extract technical attributes when needed
- Validate designs using **AI reasoning**
- Return **PASS / FAIL / WARN** results
- Provide **clear explanations and confidence scores**

---

## 💼 Business Use Cases
| Use Case | Description |
|--------|-------------|
| 🏭 Cable Manufacturing | Reduce design validation time and rework |
| ⚡ Electrical Design Review | Assist engineers with fast, reliable compliance checks |

---

## 🧠 What the System Does
- Validates **voltage rating**
- Checks **conductor material and class**
- Verifies **CSA (cross-sectional area)**
- Evaluates **insulation type and thickness**
- Compares values against IEC limits
- Generates:
  - Validation result (PASS / FAIL / WARN)
  - AI explanation
  - Confidence score

---

## 🗺️ Project Workflow

### 🧾 1 — Input Handling
- Cable design entered as JSON or text
- Example: voltage, material, CSA, insulation, thickness

### 🤖 2 — AI-Based Validation
- Gemini 3 Flash processes the input
- Extracts relevant technical attributes
- Reasons against IEC standards

### 📊 3 — Evaluation Output
- PASS / FAIL / WARN decision
- Explanation for each result
- Confidence score indicating reliability

### 🌐 4 — UI Display
- React UI displays validation results
- Clear, engineer-friendly output

---


<summary>📸 Click to view UI screenshots</summary>

#### Home Page  
![Home Page](https://github.com/user-attachments/assets/6a250b17-f985-43f9-a055-7917a2a3badd)


#### Results Page 1 
![Result Page](https://github.com/user-attachments/assets/8745176e-3bb3-4b6c-829c-16e9dc112b6c)


#### Results Page 2 
![Result Page](https://github.com/user-attachments/assets/079d532c-1043-46b7-b59c-10423829746e)


#### Results Page 3
![Result Page](https://github.com/user-attachments/assets/c48ed3f7-332f-49b7-b991-98cbfc5205f1)

---


## 🛠️ Installation & Execution

Clone repository:
```
git clone https://github.com/sarankumar74/InnoVites-AI.git
cd InnoVites-AI
```

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`


Configure Gemini API key as required by the backend logic.

---

## 🔒 Notes
- Focused on **AI reasoning**, not rule-based validation
- Designed for experimentation with engineering compliance
- Can be extended to additional IEC or IEEE standards
