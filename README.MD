# AI-Assisted Learning: Building an API Practice Project
## Why I Created This Project

I created this project as a way to **learn how to work with APIs in JavaScript**, specifically:

- making HTTP requests (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`)
- understanding how frontend apps interact with data
- handling asynchronous code using `async/await`

Instead of just watching tutorials, I wanted something **hands-on, iterative, and practical**.


## Why I Used AI

Rather than building everything from scratch or copying tutorials, I decided to use AI as a **learning assistant**.

I used AI to:
- generate structured sample data (`db.json`)
- scaffold UI ideas
- guide feature implementation step by step
- debug issues quickly
- suggest improvements and next steps

The key idea was not to let AI do everything, but to:
> **use AI as a collaborator while I remain the one learning and making decisions**

---

## Tech Stack and Why I Chose It

I intentionally chose a **simple stack** to focus on fundamentals:

### HTML + Vanilla JavaScript
- No frameworks like React or Vue
- Helps me understand:
  - DOM manipulation
  - event handling
  - state management basics
  - how `fetch()` really works

### JSON Server
- Acts as a mock backend API
- Lets me use full CRUD operations:
  - `GET`, `POST`, `PUT`, `PATCH`, `DELETE`
- More flexible than public APIs (which are usually read-only)

### Bootstrap
- Quick UI styling
- Keeps focus on logic instead of design

---

## My Learning Strategy

Instead of building everything at once, I broke the project into **versions**:

### Version 1
- Fetch and display products (`GET`)

### Version 2
- Add product management (CRUD)
  - `POST`
  - `PUT`
  - `DELETE`

### Version 3
- Add customer flow
  - cart
  - checkout
  - stock updates using `PATCH`

---

## How I Used Prompt Engineering

The most important part of this project was **how I structured my prompts**.

I didn’t just ask:
> "build me an app"

Instead, I guided the AI step-by-step.

---

## Example Prompt Progression

### 1. Generating Sample Data

```text
I want to create a JSON dataset for a mock online store using JSON Server.

Requirements:
- Include a products array and categories array
- Products should reference categories using categoryId
- Include realistic fields like price, stockQuantity, brand, description

Return clean JSON that can be used directly in db.json.
````

---

### 2. Building the First Feature

```text
I am learning how to make HTTP requests using vanilla JavaScript.

Help me build a simple index.html and scripts.js where:
- I fetch products from JSON Server
- Use async/await
- Display products using Bootstrap cards

Keep the code simple and beginner-friendly.
```

---

### 3. Iterating the Project

```text
Now I want to expand this into a learning tool.

Add:
- a store management view
- a table of products
- buttons to edit, delete, and add products
- use modals for forms

Focus on teaching CRUD operations clearly.
```

---

### 4. Adding Real-World Behavior

```text
Now I want to simulate a real store.

Add:
- add to cart
- view cart
- checkout
- reduce stock using PATCH requests

Keep everything in vanilla JS and make it educational.
```

---

## Prompt Structure I Used

I noticed that good prompts followed this structure:

### 1. Context

> What I am building and why

### 2. Constraints

> Tech stack, tools, limitations

### 3. Requirements

> Features or behavior needed

### 4. Output Format

> How I want the response structured (code, JSON, explanation)

---

## Prompt Template (Reusable)

You can copy and adapt this:

```text
I am building a [project type] to learn [concept].

Context:
- I am using [tech stack]
- I want to keep it simple and beginner-friendly

Requirements:
- [feature 1]
- [feature 2]
- [feature 3]

Constraints:
- Do not use [frameworks/libraries]
- Focus on [learning goal]

Output:
- Provide complete code
- Include explanations where necessary
- Keep it structured and readable
```

---

## AI Prompt Journal

| Step | Prompt Goal | What I Asked        | Response Summary                   | Helpfulness |
| ---- | ----------- | ------------------- | ---------------------------------- | ----------- |
| 1    | Data setup  | Generate db.json    | Created structured product dataset | ⭐⭐⭐⭐⭐       |
| 2    | Basic fetch | Display products    | Built async fetch + UI rendering   | ⭐⭐⭐⭐⭐       |
| 3    | CRUD UI     | Admin dashboard     | Table + modals for CRUD            | ⭐⭐⭐⭐        |
| 4    | Debugging   | Fix edit bug        | Identified ID mismatch issue       | ⭐⭐⭐⭐⭐       |
| 5    | Cart system | Add cart + checkout | Full cart + PATCH logic            | ⭐⭐⭐⭐⭐       |

---

## Common Issues I Ran Into

### 1. CORS Error (file:// issue)

**Problem:**

```
Access to fetch blocked by CORS
```

**Cause:**
Opening HTML directly via `file://`

**Fix:**
Run a local server:

```bash
python -m http.server 5500
```

---

### 2. Wrong Port

**Problem:**
API requests failing

**Cause:**
JSON Server running on a different port

**Fix:**

```javascript
const API_BASE_URL = "http://localhost:3000";
```

---

### 3. "Product Not Found" Bug

**Cause:**
Mismatch between string and number IDs

**Fix:**

```javascript
String(item.id) === String(productId)
```

---

### 4. PUT Overwriting Data

**Cause:**
Using PUT without including `id`

**Fix:**

```javascript
body: JSON.stringify({
  id: productId,
  ...productData
})
```

---

## How This Approach Helps Learning

This method helped me:

* learn faster by iterating instead of planning everything upfront
* understand concepts through implementation
* debug real-world issues
* see how APIs behave in practice

Most importantly:

> I wasn’t just copying code — I was guiding the process.

---

## How You Can Use This Method

You can use this same approach to learn:

* any programming language
* frameworks like React or Vue
* backend development (Node, Flask, etc.)
* system design concepts
* debugging and optimization

---

## Key Tips for Prompting

* Be specific about your goal
* Always include context
* Start small, then iterate
* Ask for explanations when needed
* Treat AI as a guide, not a replacement

---

## Reflection

This project was less about building a store and more about:

* learning how to think through problems
* structuring solutions step by step
* using AI as a learning accelerator

The biggest takeaway for me:

> The quality of what you learn depends heavily on how you ask.

---

## Final Thought

You don’t need to wait until you "know enough" to build projects.

You can:

* start small
* use AI to guide you
* iterate quickly
* learn by doing

That is what this project represents.


## Setup Instructions

### 1. Clone or Fork the Repository

Clone the project to your machine:


Or fork it first on GitHub and then clone your fork.

---

### 2. Install JSON Server

If you do not already have JSON Server installed, install it globally:

```bash
npm install -g json-server
```

If you prefer, you can install it locally in the project:

```bash
npm install json-server
```

---

### 3. Start JSON Server

Run this command in the project folder:

```bash
json-server --watch db.json --port 3000
```

This will start the mock API on:

```bash
http://localhost:3000
```

Your products endpoint will be available at:

```bash
http://localhost:3000/products
```

---

### 4. Serve the Frontend with a Local Server

Do **not** open `index.html` directly with `file://`.

Instead, run it through a local development server.

#### Option A: VS Code Live Server

If you use VS Code:

* install the **Live Server** extension
* right-click `index.html`
* select **Open with Live Server**

#### Option B: Python

If Python is installed:

```bash
python -m http.server 5500
```

Then open:

```bash
http://localhost:5500
```

#### Option C: Node

You can also use:

```bash
npx serve .
```

or

```bash
npx http-server
```

---

## Important Note About Ports

This project currently expects JSON Server to run on port `3000`.

In `scripts.js`, the API base URL is:

```javascript
const API_BASE_URL = "http://localhost:3000";
```

If you run JSON Server on another port, update this value accordingly.

---

