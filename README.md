# Y (Why?) — Landing & Onboarding Flow

A lightweight, scalable waitlist and onboarding application that captures topic interests and belief-orientation in a non-partisan way. Built with React, Vite, and Tailwind CSS.

## Overview

Y is a platform designed to foster calm, structured conversations across perspectives. The application guides users through a thoughtful onboarding process (90-120 seconds) to understand their interests and conversation preferences.

## Features

- **Landing Page**: Inspiring hero section with explainer cards and sample conversation demo
- **Multi-Step Onboarding Flow**:
  - Topic selection (1-5 topics from 9 categories)
  - Dynamic follow-up questions for each selected topic
  - Comfort level assessment
  - Timezone and availability preferences
  - Email capture with consent
- **Progressive Disclosure**: One question at a time to minimize cognitive load
- **Accessibility First**: ARIA labels, keyboard navigation, focus management
- **LocalStorage Persistence**: Draft answers automatically saved
- **Responsive Design**: Mobile-first approach

## Design Principles

- **Curiosity-first**: Questions designed to explore understanding, not debate
- **Civility-by-design**: Non-partisan language throughout
- **Psychological safety**: Gentle prompts and non-judgmental framing
- **Minimal friction**: Simple, clear interface with visual progress tracking

## Tech Stack

- **React 18**: Modern React with hooks
- **Vite**: Fast build tool and dev server
- **Tailwind CSS**: Utility-first styling
- **React Router**: Client-side routing
- **LocalStorage**: Client-side state persistence

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Deployment to GitHub Pages

This project is configured for automatic deployment to GitHub Pages using GitHub Actions.

### Setup Steps

1. **Create a GitHub repository** (if you haven't already):
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   ```

2. **Commit and push your code**:
   ```bash
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git push -u origin main
   ```

3. **Enable GitHub Pages**:
   - Go to your repository on GitHub
   - Click **Settings** → **Pages**
   - Under **Source**, select **GitHub Actions**
   - The workflow will automatically deploy on every push to `main`

4. **Your site will be available at**:
   - If repo is named `username.github.io`: `https://username.github.io`
   - Otherwise: `https://username.github.io/REPO_NAME`

### Manual Deployment

You can also deploy manually using:
```bash
npm run deploy
```

This will build the project and push it to the `gh-pages` branch.

## Project Structure

```
src/
├── components/         # Reusable UI components
│   ├── ChipList.jsx   # Multi-select chip interface
│   ├── FramedChoice.jsx   # Single-select radio cards
│   ├── Slider.jsx     # 1-5 scale slider
│   ├── TZPicker.jsx   # Timezone and availability selector
│   ├── EmailCapture.jsx   # Email form with validation
│   ├── ProgressBar.jsx    # Step progress indicator
│   └── Toast.jsx      # Notification component
├── pages/             # Main application pages
│   ├── Landing.jsx    # Homepage
│   ├── Onboarding.jsx # Multi-step onboarding flow
│   └── Confirmation.jsx   # Success page
├── data/              # Static content
│   └── topics.json    # Topic questions and options
├── hooks/             # React hooks
│   └── useOnboarding.jsx  # State management context
├── utils/             # Helper functions
│   └── api.js         # API integration (mock)
├── App.jsx            # Main app component
├── main.jsx           # App entry point
└── index.css          # Global styles and design system
```

## Color Palette

The design uses a calm, non-political color scheme:

- **Ink 900** (#111318): Headings
- **Slate 700** (#344054): Body text
- **Mist 100** (#F3F5F7): Page background
- **Y Blue 500** (#3A7AFE): Primary CTA (curiosity)
- **Sage 400** (#70BFA1): Secondary, success (empathy)
- **Amber 400** (#FBBF24): Contextual attention
- **Rose 400** (#FB7185): Gentle errors

## Topics

The app covers 9 conversation topics:

1. Climate
2. Free Speech
3. AI & Ethics
4. Faith & Belief
5. Gender & Identity
6. Migration
7. Education
8. Politics & Democracy
9. Tech & Privacy

Each topic includes 4 questions:
- Q1: Moral/value lens
- Q2: Curiosity direction
- Q3: Certainty level (1-5 slider)
- Q4: Conversation tone preference

## API Integration

The app is ready for API integration. Update `src/utils/api.js` to connect to your backend:

```javascript
export async function submitWaitlist(data) {
  const response = await fetch('/api/waitlist', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  return response.json()
}
```

### Expected Payload Format

```json
{
  "topics": ["climate", "speech"],
  "answers": {
    "climate": {
      "q1": "protect_future",
      "q2": "global_cooperation",
      "q3": 4,
      "q4": "data_informed"
    }
  },
  "comfort": 4,
  "tz": "America/Los_Angeles",
  "availability": {
    "morning": false,
    "afternoon": true,
    "evening": true
  },
  "email": "user@example.com",
  "name": "Jane Doe",
  "consent": true
}
```

## Accessibility

The application follows WCAG 2.1 Level AA guidelines:

- Minimum 4.5:1 contrast ratios
- Keyboard navigation support
- ARIA labels and roles
- Focus indicators
- Screen reader compatibility
- Respects `prefers-reduced-motion`

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

All rights reserved © 2025 Y

## Contact

For questions or feedback, please visit our website.
