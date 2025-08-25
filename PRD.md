# 📄 PRD: Flow Architect (Lean MVP — with Interactive Q\&A Council)

## 1. Product Overview

Flow Architect is a **backend system design validation tool**. Developers draw their systems, add parameters, and receive **expert review feedback** from an AI “Council.” Unlike a static report, the Council engages in a **Q\&A dialogue**, asking targeted questions and refining its analysis based on the user’s answers.

---

## 2. MVP Scope (Revised)

1. Visual canvas with predefined components.
2. Parameterized nodes.
3. Structured Backend Flow Format (BFF) JSON export.
4. **Interactive Q\&A with the AI Council**, where answers persist and influence the next round of feedback.

---

## 3. Features

### 3.1 Visual Canvas

*(same as before, unchanged)*

---

### 3.2 Parameterized Nodes

*(same as before, unchanged)*

---

### 3.3 Backend Flow Format (BFF) JSON Export

*(same as before, unchanged)*

---

### 3.4 AI Council Validation (Revised to Interactive Q\&A)

**Council Personas:**

* Scalability Guru
* Reliability & Resiliency Expert
* Security & Compliance Officer
* Cost Optimizer

**Interaction Model:**

1. When user runs validation:

   * Each persona produces **a set of questions** instead of pure findings.
   * Each question highlights a node/edge it’s about.
2. User answers questions directly in the results panel.

   * E.g., “Q: How will this service handle retries if the DB is overloaded?” → user types answer.
3. Answers are stored in context with the design’s BFF JSON.
4. Next validation run:

   * Council considers **BFF + user’s answers** to refine analysis.
   * Personas may ask follow-up questions or validate answers.
   * If an answer is incomplete or introduces risk, the Council highlights it.

**Output Format Example:**

```json
{
  "persona": "Reliability Expert",
  "questions": [
    {
      "id": "q1",
      "node": "db_orders",
      "question": "What is the failover strategy if this database goes down?",
      "user_answer": "We will use a standby replica in another region with automatic failover.",
      "analysis": "This mitigates downtime, but consider replication lag and data consistency during failover."
    }
  ]
}
```

**User Experience:**

* Results panel shows tabs by persona.
* Each entry = Q → Answer → Council’s follow-up analysis.
* If unanswered, question remains “open” and is asked again on next run.

**Persistence:**

* User answers are saved alongside diagram JSON (BFF + Q\&A history).
* Re-running validation carries context forward (not a fresh start).

---

## 4. User Flow (Revised)

1. Open app → blank canvas.
2. Add components (Service, DB, Cache, Queue).
3. Connect components with arrows.
4. Add parameters to nodes.
5. Click **“Run Validation.”**
6. AI Council generates **questions** grouped by persona.
7. User reviews panel → answers questions.
8. User clicks **“Re-run Analysis”** → Council incorporates answers:

   * Refines feedback.
   * Asks follow-ups.
   * Validates or challenges answers.
9. Session persists → user can return later, see past answers + context.

---

## 5. Success Metrics (Updated)

* **Engagement:** avg # of questions answered per validation.
* **Iteration:** % of sessions with multiple validation runs.
* **Resolution:** % of questions marked as “answered” by user.
* **Depth:** avg # of follow-up questions asked per answered question.

---
