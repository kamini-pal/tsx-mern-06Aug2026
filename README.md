# 🌌 Star Wars Characters Explorer

A modern, responsive web application built with **React**, **TypeScript**, and **Vite** to explore iconic characters, their homeworld details, and species information from the Star Wars universe using the Star Wars API (SWAPI).

---

## 🚀 Features

- **Character Catalog**: Browse characters with random avatar images and formatted attributes.
- **Dynamic Species Colors & Badges**: Distinct visual badge and colored card borders based on species (e.g., Human, Droid, Wookiee, Rodian, Hutt).
- **In-Memory Species Cache**: Fast response times and minimized API calls by caching fetched species data.
- **Interactive Character Modal**: View comprehensive details including height (in meters), mass, birth year, created date, and total film appearances.
- **Homeworld Information**: Dynamically fetched homeworld data inside the modal with name, terrain, climate, and population count.
- **Pagination**: Navigate seamlessly across pages with Next and Previous controls.
- **Modern Loading & Error States**: Smooth CSS spinner animations and friendly error recovery with a Retry option.
- **Accessibility & Responsiveness**: Keyboard navigable cards, semantic HTML, ARIA attributes, and fully responsive layouts across mobile, tablet, and desktop devices.

---

## 🛠️ Tech Stack

- **Framework**: React 19 (Functional Components & Hooks)
- **Language**: TypeScript
- **Build Tool**: Vite
- **HTTP Client**: Axios
- **Date Utility**: date-fns
- **Modal Component**: react-modal
- **Styling**: Vanilla CSS (CSS Grid, Flexbox, Keyframe animations)

---

## 📁 Folder Structure

```text
star-wars-app/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── CharacterCard.tsx       # Character card with species badge & left border
│   │   ├── CharacterCard.css        # Card & grid layout styles
│   │   ├── CharacterModal.tsx      # Modal with character & homeworld details
│   │   ├── CharacterModal.css      # Modal overlay & animations
│   │   ├── Loader.tsx              # Reusable loading spinner component
│   │   ├── Loader.css              # Loader & error card styles
│   │   ├── Pagination.tsx          # Reusable page navigation component
│   │   └── Pagination.css          # Pagination button styles
│   ├── pages/
│   │   └── Home.tsx                # Main view managing character data & state
│   ├── services/
│   │   └── api.ts                  # Axios API service for SWAPI
│   ├── types/
│   │   └── character.ts            # TypeScript interfaces (Character, Homeworld, ApiResponse)
│   ├── utils/
│   │   └── species.ts              # Species color mapping & in-memory cache helper
│   ├── App.tsx                     # Root App component
│   ├── index.css                   # Global styles & CSS reset
│   └── main.tsx                    # React DOM entry point
├── index.html                      # HTML template
├── package.json                    # Project dependencies & scripts
├── tsconfig.json                   # TypeScript configuration
└── README.md                       # Project documentation
```

---

## 💻 Installation & Setup

### Prerequisites
Make sure you have **Node.js** (v18+) and **npm** installed on your system.

### Steps

1. **Clone the Repository**
   ```bash
   git clone https://github.com/your-username/star-wars-app.git
   cd star-wars-app
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start the Development Server**
   ```bash
   npm run dev
   ```

4. **Open in Browser**
   Open your browser and navigate to `http://localhost:5173/`

---

## 🔗 Links

- **Live Demo**: `[Insert Live Demo Link Here]`
- **GitHub Repository**: `[Insert GitHub Repository Link Here]`

---

## 📸 Screenshots

![alt text](image.png)

![alt text](image-1.png)

![alt text](image-2.png)





## 🔮 Future Improvements

- [ ] Search and filter characters by name or gender
- [ ] Direct page number selector in pagination
- [ ] Dark/Light mode theme toggle
- [ ] Species icon illustrations
- [ ] Starship and vehicle details integration
