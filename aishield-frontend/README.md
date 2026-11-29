# AIShield – LLM-Based Prompt Security Gateway

## Overview

AIShield is a defensive security gateway designed to improve the security of Large Language Model (LLM) applications by identifying and filtering potentially malicious or suspicious user prompts before they reach the language model.

As LLM applications become increasingly popular, they are exposed to security risks such as prompt injection, instruction manipulation, and attempts to bypass system-level instructions.

AIShield introduces a validation layer between the user and the LLM to inspect incoming prompts and provide an additional layer of protection.

## Key Features

- **Prompt Security Detection:** Identifies suspicious prompt patterns using rule-based detection.
- **Input Validation:** Inspects user prompts before processing them through the language model.
- **Local LLM Integration:** Uses Ollama to run the Gemma 2B model locally.
- **API-Based Architecture:** Uses FastAPI to handle communication between the frontend and backend.
- **Interactive User Interface:** Provides a React-based interface for submitting prompts and viewing responses.
- **Defensive Prompt Filtering:** Helps prevent potentially unsafe instructions from directly reaching the LLM.

## Technology Stack


Frontend - React.js 
Backend - Python, FastAPI 
LLM Framework - LangChain 
Language Model - Gemma 2B 


## System Architecture

The application follows a simple request-processing workflow:

1. The user submits a prompt through the React frontend.
2. The frontend sends the prompt to the FastAPI backend.
3. The backend passes the input through the prompt detection mechanism.
4. Suspicious patterns are identified using predefined detection rules.
5. Validated prompts are forwarded to the locally hosted LLM.
6. The generated response is returned to the frontend.

## Project Workflow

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
   Prompt Detection
         |
     +---+---+
     |       |
 Suspicious  Validated
     |       |
  Rejected   v
          Ollama
             |
             v
          Gemma 2B
             |
             v
       Generated Response
             |
             v
       React Frontend
```

## Security Considerations

AIShield focuses on defensive LLM security practices, including:

- Detecting attempts to override previous instructions.
- Identifying suspicious instruction patterns.
- Validating user inputs before LLM processing.
- Adding a security checkpoint to the LLM request pipeline.

**Note:** The current rule-based detection approach is not a complete defense against all prompt injection attacks. More advanced detection and evaluation mechanisms can be introduced in future iterations.

## Future Enhancements

- Expand prompt injection detection using OWASP LLM Top 10 security concepts.
- Introduce a dataset-based approach for evaluating benign and malicious prompts.
- Improve detection accuracy and reduce false positives.
- Explore FAISS-based retrieval for security-related enhancements.
- Add comprehensive security testing and evaluation.
- Improve the frontend with detailed prompt validation feedback.

## Project Goal

The primary goal of AIShield is to demonstrate how a security gateway can be integrated into an LLM application to inspect user inputs and reduce exposure to prompt-based attacks.

AIShield aims to make LLM applications more secure through input validation, prompt inspection, and controlled interaction with locally hosted language models.

---

**AIShield – Building a Safer Layer for LLM Applications.**