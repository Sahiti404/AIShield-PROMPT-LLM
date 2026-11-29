# AIShield – LLM Prompt Security Gateway

AIShield is a defensive LLM security gateway designed to identify and filter potentially malicious prompts before they reach a Large Language Model (LLM).

The project focuses on improving the security of LLM-based applications by detecting suspicious user inputs, validating prompts, and providing a safer interaction layer between users and AI models.

## Features

- **Prompt Injection Detection:** Identifies suspicious instructions and potentially malicious prompt patterns.
- **Prompt Validation:** Examines user inputs before forwarding them to the language model.
- **Secure LLM Interaction:** Provides a protective layer between users and the underlying LLM.
- **Backend API:** Uses FastAPI to handle requests and process prompts.
- **Interactive Frontend:** Provides a React-based interface for user interaction.
- **Local LLM Integration:** Supports locally hosted models through Ollama.

## Technology Stack

| Component | Technologies |
|---|---|
| Frontend | React.js, JavaScript, CSS |
| Backend | Python, FastAPI |
| LLM Integration | LangChain, Ollama |
| Language Model | Gemma 2B |
| Prompt Detection | Python-based detection logic |
| Version Control | Git, GitHub |

## Project Architecture

```text
                 User
                   |
                   v
          React Frontend
                   |
                   v
             FastAPI Backend
                   |
                   v
          Prompt Security Layer
                   |
             Prompt Analysis
                   |
          +--------+--------+
          |                 |
          v                 v
     Suspicious          Safe Prompt
       Prompt                |
          |                  v
          v              Ollama LLM
      Block/Reject           |
                             v
                       Model Response
                             |
                             v
                       React Frontend
```

## Project Structure

```text
AIShield/
│
├── aishield-frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dashboard.js
│   │   │   └── Login.js
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   ├── package.json
│   └── README.md
│
├── attack_examples.py
├── chatbott.py
├── detector.py
├── main.py
├── protected_chatbot.py
├── secure_chatbot.py
├── semantic_detector.py
├── requirements.txt
└── .gitignore
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Sahiti404/AIShield-PROMPT-LLM.git
```

```bash
cd AIShield-PROMPT-LLM
```

### 2. Set up the Python backend

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

### 3. Set up Ollama

Install Ollama from:

https://ollama.com/

Download the Gemma 2B model:

```bash
ollama pull gemma:2b
```

Ensure Ollama is running before starting the backend.

### 4. Start the backend

```bash
uvicorn main:app --reload
```

The FastAPI application should be available at:

```text
http://127.0.0.1:8000
```

API documentation:

```text
http://127.0.0.1:8000/docs
```

### 5. Set up the React frontend

Open another terminal:

```bash
cd aishield-frontend
```

Install frontend dependencies:

```bash
npm install
```

Start the React application:

```bash
npm start
```

The frontend should open at:

```text
http://localhost:3000
```

## How It Works

1. A user submits a prompt through the React frontend.
2. The frontend sends the request to the FastAPI backend.
3. The prompt security layer analyzes the input for suspicious patterns.
4. Potentially malicious prompts are rejected.
5. Validated prompts are forwarded to the locally hosted LLM through Ollama.
6. The generated response is returned to the frontend.

## Security Focus

AIShield explores defensive approaches to common LLM application security risks, particularly:

- Prompt injection
- Attempts to override system instructions
- Suspicious instruction patterns
- Unsafe user input

**Note:** AIShield is an experimental security project. Its detection mechanisms are not guaranteed to identify every malicious prompt and should not be considered a complete production-grade security solution.

## Future Enhancements

- Improve prompt injection detection using more advanced detection techniques.
- Expand security testing with larger benign and malicious prompt datasets.
- Integrate OWASP Top 10 for LLM Applications security concepts.
- Improve detection accuracy and reduce false positives.
- Add comprehensive security testing and monitoring.


---

*AIShield – Building safer interactions with Large Language Models.*
