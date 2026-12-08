# Persona-Aware AI Analysis System: HEMOTION

> An AI-powered application that combines computer vision and human-centered design principles to generate context-aware feedback on digital interfaces.

## Table of Contents

- [Overview](#overview)
- [Problem Statement](#problem-statement)
- [Project Objectives](#project-objectives)
- [Key Features](#key-features)
- [How It Works](#how-it-works)
- [System Architecture](#system-architecture)
- [Technology Stack](#technology-stack)
- [Application Workflow](#application-workflow)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Configuration](#environment-configuration)
- [API Documentation](#api-documentation)
- [Database and Data Management](#database-and-data-management)
- [Security and Privacy](#security-and-privacy)
- [Performance and Reliability](#performance-and-reliability)
- [Design Considerations](#design-considerations)
- [Limitations](#limitations)
- [Future Improvements](#future-improvements)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

The Persona-Aware AI Analysis System is an AI-powered application designed to make digital interface evaluation more contextual and user-centered.

Traditional interface evaluation often relies on generalized usability and accessibility guidelines. While these principles provide a useful foundation, they do not always account for differences in users' abilities, experiences, expectations, and interaction needs.

This project explores how artificial intelligence and computer vision can support more personalized interface evaluation.

By integrating Anthropic's Claude Vision API, the application processes visual interface inputs and generates AI-assisted analysis based on defined user perspectives.

The system combines a React-based frontend, a FastAPI backend, and an SQLite database to deliver an interactive experience with persistent user data.

### Project Information

| Attribute          | Description                                          |
| ------------------ | ---------------------------------------------------- |
| Project type       | Final-year academic project                          |
| Category           | Artificial Intelligence / Human-Computer Interaction |
| Architecture       | Client-server                                        |
| Frontend           | React                                                |
| Backend            | Python / FastAPI                                     |
| Database           | SQLite                                               |
| AI integration     | Anthropic Claude Vision API                          |
| Authentication     | JWT / bcrypt                                         |
| Platform           | Desktop web application                              |
| Development status | [Add current status]                                 |

---

## Problem Statement

Digital interfaces are designed for diverse users, but evaluation processes frequently prioritize generalized usability standards over individual user needs.

An interface that appears straightforward to one person may present significant interaction difficulties to another.

Differences in visual perception, cognitive processing, digital literacy, and accessibility requirements can influence how people understand and interact with digital products.

Manual interface evaluation can also be time-consuming and may require specialized knowledge.

This project investigates how vision-capable AI models can assist in evaluating digital interfaces while considering different user perspectives.

The proposed solution provides an AI-assisted approach to visual interface analysis, making it possible to generate more contextual feedback and identify potential usability and accessibility concerns.

## Project Objectives

The primary objective is to develop a persona-aware AI system that supports the evaluation of digital interfaces through visual analysis and contextual feedback.

Specific objectives include:

1. Integrate a vision-capable AI model for interpreting visual interface inputs.
2. Introduce persona-based analysis to contextualize AI-generated feedback.
3. Develop an intuitive interface for submitting and reviewing analyses.
4. Implement secure user authentication.
5. Provide persistent storage for analysis history.
6. Develop a reliable backend for managing AI requests and responses.
7. Incorporate appropriate loading, error-handling, and timeout mechanisms.
8. Explore the application of AI in human-centered interface evaluation.

---

## Key Features

### 1. AI-Powered Visual Analysis

The application integrates Anthropic's Claude Vision API to interpret submitted visual content.

The AI model processes visual inputs and generates structured feedback based on the application's analysis instructions.

### 2. Persona-Aware Evaluation

The system incorporates user personas into the analysis process to encourage consideration of different user needs and interaction perspectives.

Rather than treating every user as having identical requirements, persona-aware evaluation introduces additional context into the analysis.

### 3. Interactive Analysis Interface

The React frontend provides an interface through which users can interact with the system, submit analysis requests, and view generated results.

### 4. User Authentication

The application implements authentication using:

- JSON Web Tokens (JWT) for authentication and session-related authorization.
- bcrypt for secure password hashing.

### 5. Persistent Analysis History

SQLite provides persistent storage for application data, including user-related information and analysis records.

This allows previously generated results to remain accessible beyond an individual session.

### 6. Structured AI Responses

The backend processes AI-generated responses and parses the returned content into a format that can be presented consistently by the frontend.

### 7. Loading and Error States

The application accounts for potentially lengthy AI processing operations through loading indicators, request timeouts, and error handling.

---

## How It Works

The application follows a client-server architecture.

At a high level, the process involves five stages:

1. **User interaction:** The user accesses the application and provides the visual input and relevant analysis context.
2. **Request processing:** The React frontend sends the request to the FastAPI backend.
3. **AI interpretation:** The backend communicates with Claude Vision to process the visual input and generate contextual feedback.
4. **Response processing:** The backend validates and parses the AI response into a structured format.
5. **Results presentation:** The frontend displays the generated analysis, while relevant information is persisted in the database.

---

## System Architecture

The application is organized into three primary layers.

### Frontend Layer

Built with React, this layer handles:

- User interaction.
- Input submission.
- Authentication-related interfaces.
- Loading and error states.
- Analysis results presentation.
- Analysis history.

### Backend Layer

Built with FastAPI, this layer handles:

- API request processing.
- Authentication and authorization.
- AI service integration.
- Response parsing.
- Database operations.
- Error handling and request management.

### AI and Data Layer

This layer consists of:

- Anthropic Claude Vision API for visual interpretation and AI-generated feedback.
- SQLite for persistent application data.

### Architecture Diagram

```text
             USER
               |
               v
       REACT FRONTEND
               |
               | HTTP Requests
               v
        FASTAPI BACKEND
               |
       +-------+--------+
       |       |        |
       v       v        v
  AUTHENTI-  CLAUDE   SQLITE
  CATION     VISION   DATABASE
  JWT/       API
  BCRYPT
       |       |
       |       v
       |   AI RESPONSE
       |       |
       +-------+
               |
               v
       RESPONSE PROCESSING
               |
               v
        REACT FRONTEND
               |
               v
        ANALYSIS RESULTS
```

---

## Technology Stack

| Technology                  | Purpose                               |
| --------------------------- | ------------------------------------- |
| React                       | Frontend development and UI rendering |
| Python                      | Backend programming                   |
| FastAPI                     | REST API development                  |
| SQLite                      | Relational database                   |
| Anthropic Claude Vision API | AI-powered visual interpretation      |
| JWT                         | Authentication tokens                 |
| bcrypt                      | Password hashing                      |
| HTTP/JSON                   | Frontend-backend communication        |

### Why These Technologies?

**React**

Provides a component-based approach to building interactive user interfaces and managing application state.

**FastAPI**

Provides a lightweight and efficient framework for developing Python APIs, with request validation and automatic API documentation.

**SQLite**

Offers a lightweight relational database suitable for a self-contained application without requiring a separate database server.

**Claude Vision API**

Enables the system to interpret visual inputs and generate natural-language feedback using a vision-capable AI model.

---

## Database and Data Management

SQLite is used as the application's relational database.

The database supports persistent storage of relevant application information.

The intended data categories include:

- User account information.
- Authentication-related records, where applicable.
- Submitted analysis records.
- Generated analysis results.
- Analysis history.

Passwords should be stored as bcrypt hashes rather than plaintext.

Database schema and relationships should be documented alongside the backend models.

---

## Security and Privacy

Security and privacy are important considerations because the application handles user accounts and potentially sensitive visual inputs.

The implementation incorporates the following security mechanisms:

- Password hashing using bcrypt.
- JWT-based authentication.
- Environment variables for API credentials.
- Backend-mediated communication with the AI service.
- Protected application functionality.
- Controlled handling of API requests and responses.

Users should avoid submitting confidential or personally identifiable information in visual inputs unless the application has appropriate protections and policies in place.

The application should also clearly communicate how submitted images and generated analysis are handled and stored.

---

## Performance and Reliability

AI-powered operations introduce additional latency compared with conventional application requests.

The project therefore considers the following:

- A target analysis response time of approximately 10–15 seconds.
- Loading indicators during AI processing.
- Request timeout handling.
- Error handling for failed AI requests.
- Structured response parsing.
- Persistent analysis history.

Actual response times depend on image size, network conditions, API availability, and model processing time. The target should not be interpreted as a guaranteed response time.

---

## Design Considerations

The project considers several human-centered design principles.

**Usability:** The application should make submitting visual inputs and understanding generated results straightforward.

**Accessibility:** The analysis process aims to identify potential accessibility concerns and account for different user perspectives.

**Personalization:** Persona-based context provides an additional dimension to otherwise generalized AI feedback.

**Feedback and responsiveness:** Loading indicators, meaningful error messages, and structured results help users understand the application's state.

**Privacy:** User credentials and submitted data require responsible handling.

---

## Limitations

The system has several limitations that should be considered when interpreting its output.

1. AI-generated feedback may contain inaccuracies or omit important interface issues.
2. Visual analysis alone cannot establish the complete usability of an interface.
3. Persona-based analysis is dependent on the quality and specificity of the persona context.
4. The quality of generated feedback may vary depending on the submitted image and AI model.
5. The application depends on external AI API availability and network connectivity.
6. AI-generated recommendations should be treated as decision-support information rather than definitive usability evaluations.

---

## Future Improvements

Potential areas for further development include:

- Supporting additional user personas and accessibility scenarios.
- Improving the structure and consistency of AI-generated feedback.
- Introducing comparative analysis across different personas.
- Adding more comprehensive usability evaluation criteria.
- Supporting additional visual input formats.
- Incorporating user feedback to evaluate the usefulness of AI-generated recommendations.
- Expanding automated testing and performance monitoring.
- Exploring additional AI models and evaluation approaches.
- Deploying the application for broader user testing.

---

## Contributing

Contributions, suggestions, and technical feedback are welcome.

To contribute:

1. Fork the repository.
2. Create a new feature branch.
3. Implement your changes.
4. Test your implementation.
5. Submit a pull request describing the changes.
---

## Author

**MFONA PHYLEA AFUNDOH**

Software Developer | UX Designer | HCI and AI Enthusiast

---

*Developed as a final-year academic project exploring the intersection of artificial intelligence, computer vision, and human-centered interface evaluation.*
