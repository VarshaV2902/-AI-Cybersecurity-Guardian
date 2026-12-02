# AI Cybersecurity Guardian — Cyber LOCK

An AI-powered cybersecurity awareness assistant that investigates suspicious messages and URLs using Large Language Model (LLM) reasoning and Python-based analysis tools.

## 1. Project Overview

Cyber LOCK is an AI-powered cybersecurity awareness prototype designed to help ordinary users understand potential online threats, including phishing messages, suspicious links, and fraudulent communications.

Users can submit suspicious messages and optionally provide URLs. The AI analyses the submitted information, uses Python tools to extract relevant indicators and inspect URL structures, and generates an investigation report containing a risk assessment, reasoning, and recommended actions.

The project demonstrates an LLM-powered tool-calling workflow integrated with a web application.

## 2. Key Features

- AI-powered suspicious message investigation.
- LLM-based threat analysis and classification.
- Extraction of email addresses, phone numbers, and URLs.
- URL structure inspection using Python.
- AI-generated risk assessment and reasoning.
- Recommended actions to help users respond to suspicious communications.
- User View for displaying investigation results.
- Admin View for displaying available agent tool executions and their results.

## 3. Technology Stack

### Frontend
- React 19
- JavaScript
- HTML5
- CSS3
- Vite

### Backend
- Python
- FastAPI
- Pydantic
- Uvicorn

### AI Integration
- Google Gemini API
- Google GenAI Python SDK
- Gemini 3.5 Flash Lite
- Python function-calling tools

## 4. Agent Architecture and Workflow

The application follows an LLM-powered tool-calling workflow.

1. **Input:** The user submits a suspicious message and optionally a URL through the React interface.
2. **API Processing:** FastAPI receives the request and validates the input using Pydantic.
3. **LLM Reasoning:** The Gemini model analyses the submitted content using the investigation instructions.
4. **Tool Execution:** The model can invoke Python tools:
   - `extract_message_indicators()` identifies email addresses, phone numbers, and URLs in the submitted message.
   - `inspect_url()` examines URL characteristics such as hostname, scheme, HTTPS usage, IP address, port, and other structural details.
5. **Evidence Analysis:** The tool results are made available to the model for its investigation.
6. **Risk Assessment:** The model generates a structured analysis containing the risk level, threat type, summary, indicators, reasoning, and recommended actions.
7. **Output:** FastAPI returns the investigation results to React.
8. **Monitoring View:** The Admin View displays the available tool execution details and results.

Tool execution is guided by the LLM instructions and the submitted investigation context. This is a prototype demonstrating LLM-based reasoning and function calling, not a fully autonomous production security operations system.

## 5. Project Structure

```text
AI-Cybersecurity-Guardian/
|
|-- app/
|   |-- main.py
|   |-- llm.py
|
|-- frontend/
|   |-- public/
|   |-- src/
|   |   |-- App.jsx
|   |   |-- App.css
|   |   |-- index.css
|   |-- package.json
|   |-- package-lock.json
|   |-- vite.config.js
|
|-- requirements.txt
|-- test_gemini.py
|-- .gitignore
|-- .env
|-- README.md
```

Note: The `.env` file contains the API key and must remain local. It is excluded from version control through `.gitignore`.

## 6. Prerequisites

Install the following:

- Python 3.10 or later
- Node.js and npm
- Google Gemini API key
- Git (optional, for cloning the repository)

An internet connection is required for Gemini API access.

## 7. Installation and Setup

### Step 1: Clone the repository

```bash
git clone <your-github-repository-url>
cd AI-Cybersecurity-Guardian
```

Alternatively, open the downloaded project directory in VS Code.

### Step 2: Create a Python virtual environment

```powershell
python -m venv venv
```

### Step 3: Activate the virtual environment

Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

### Step 4: Install backend dependencies

```powershell
pip install -r requirements.txt
```

### Step 5: Configure the Gemini API key

Create a `.env` file in the project root directory.

Add the following:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Replace the placeholder with your own Gemini API key.

**Security note:** Never commit or upload your actual `.env` file or API key to GitHub.

### Step 6: Start the backend

From the project root directory, run:

```powershell
python -m uvicorn app.main:app --reload
```

Backend:

```text
http://127.0.0.1:8000
```

API documentation:

```text
http://127.0.0.1:8000/docs
```

Health check:

```text
http://127.0.0.1:8000/health
```

### Step 7: Install frontend dependencies

Open a second terminal and navigate to the frontend directory:

```powershell
cd frontend
```

Install dependencies:

```powershell
npm install
```

### Step 8: Start the frontend

```powershell
npm run dev
```

Frontend:

```text
http://localhost:5173
```

Keep both the backend and frontend development servers running while using the application.

## 8. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Application welcome message and status |
| GET | `/health` | Backend health check |
| POST | `/investigate` | Investigates a suspicious message and optional URL |

### Example Investigation Request

```json
{
  "message": "Your bank account will be blocked. Verify your identity immediately.",
  "url": "http://example.com/verify"
}
```

The investigation endpoint returns an AI-generated analysis containing fields such as:

- Risk level
- Threat type
- Summary
- Identified indicators
- Reasoning
- Recommended actions

The response also includes available tool execution information for the Admin View.

## 9. Testing and Observed Results

The application has been manually tested using synthetic investigation scenarios.

| Test Scenario | Observed Result |
|---|---|
| Bank-themed suspicious message with a separate URL | AI classified the message as High Risk / Phishing |
| Suspicious URL embedded inside a message | Message indicators were extracted and URL inspection was executed |
| Benign appointment confirmation | AI classified the message as Low Risk |

The Admin View was used to verify the execution and returned results of the Python analysis tools.

These tests demonstrate basic application functionality. They do not establish production-level detection accuracy.

## 10. Design Decisions

- **Gemini LLM:** Used for contextual analysis and generating investigation results.
- **Python function calling:** Allows the model to use analysis tools instead of relying exclusively on its generated response.
- **FastAPI:** Provides a lightweight backend API for processing investigation requests.
- **React:** Provides an interactive interface for submitting suspicious content and viewing results.
- **User and Admin Views:** Separate the user-facing investigation report from the technical tool execution details.
- **Synthetic test scenarios:** Used to test basic suspicious and benign inputs without interacting with real malicious websites.

## 11. Assumptions and Limitations

- The application is an educational prototype, not a replacement for professional cybersecurity services.
- Test messages and URLs are synthetic examples.
- URL inspection focuses on structural characteristics and does not verify a URL against live threat-intelligence databases.
- The application does not visit suspicious websites.
- AI-generated risk assessments may contain errors and should not be treated as definitive security verdicts.
- The Admin View is a demonstration interface. It does not implement authentication or role-based access control.
- Testing has been performed using a limited set of synthetic scenarios.
- Formal precision, recall, and other evaluation metrics have not yet been established.
- Production deployment, security hardening, and extensive testing remain future work.

## 12. Future Improvements

- Integration with trusted threat-intelligence services.
- Secure authentication and role-based access control.
- Larger labelled evaluation datasets.
- Formal precision, recall, and F1-score measurements.
- Improved agent planning and multi-step investigation capabilities.
- Production deployment with monitoring and structured logging.

## 13. Project Objective

The objective of this project is to demonstrate practical implementation of an LLM-powered cybersecurity assistant through AI reasoning, Python tool execution, API integration, and an interactive web interface.

**Project:** AI Cybersecurity Guardian — Cyber LOCK