# Infinite Scroll Image Blog with Background Notifications

This project is a single-page image blog application built as part of the
Frontend Developer assignment for TradeGospel.

The application allows users to upload multiple images, preview them before publishing,
and view them in a responsive, Pinterest-style masonry feed with infinite scrolling.
As a bonus feature, the app simulates background server notifications and displays
them in the UI without interrupting the user experience.

---

## Assignment Objective

The goal of this assignment was to evaluate:
- UI/UX skills
- State management using React
- Component-based architecture
- Smooth infinite scrolling behavior
- Handling asynchronous background tasks

---

## Features Implemented

### Image Upload
- Users can upload multiple images at once
- Image previews are shown before publishing
- On clicking **Publish**, images are added to the main feed

### Masonry Image Feed
- Pinterest-style masonry (colossal) layout
- Each post displays:
  - Image
  - Dummy title (Post #1, Post #2, etc.)
  - Timestamp
- Fully responsive for mobile and desktop devices

### Infinite Scrolling
- A fixed number of posts load initially
- More posts load automatically as the user scrolls
- Infinite scrolling is implemented using **IntersectionObserver**
- Additional posts are simulated by duplicating existing content

### Background Notifications (Bonus)
- Background server behavior is simulated using `setTimeout` and `setInterval`
- Random notifications such as:
  - “New image processing complete”
  - “Background sync finished”
- Notifications are shown as:
  - Non-blocking toast messages
  - A notification badge in the header
- All timers are properly cleaned up on component unmount to avoid memory leaks

---

## Tech Stack

- **Next.js** (App Router)
- **React Hooks** (`useState`, `useEffect`, `useRef`)
- **Tailwind CSS**
- **JavaScript (ES6)**

No heavy UI libraries (Material UI, Ant Design, etc.) were used.

---

## Data Handling

- Image posts are stored using React component state
- Posts are optionally persisted using `localStorage`
- No backend or external database is used, as per assignment requirements

---

## Project Structure

```text
app/
├── page.tsx                
├── layout.tsx              
├── globals.css             
│
├── components/
│   ├── Header.jsx           
│   ├── ImageUpload.jsx      
│   ├── MasonryFeed.jsx      
│   └── NotificationToast.jsx  



## Getting Started

# Installation
npm install

# Run the Project Locally
npm run dev


# Open the browser and navigate to:

http://localhost:3000

