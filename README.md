# Dishcovery Frontend (Next.js + HeroUI)

Frontend for **Dishcovery**, a recipe discovery platform.  
Users can explore world cuisines via interactive maps, dropdown filters, and detailed recipe views.

---

## Tech Stack
- [Next.js 14](https://nextjs.org/) (App Router)
- [React](https://react.dev/)
- [HeroUI](https://heroui.dev/) — modern UI components
- [Tailwind CSS](https://tailwindcss.com/) — styling
- [react-simple-maps](https://www.react-simple-maps.io/) — world maps with zoom & annotations
- [D3.js](https://d3js.org/) — color scales for map data
- [TypeScript](https://www.typescriptlang.org/)

---

## Features
### Powerful Recipe Search
- Search by **title** or keyword
- Filter by:
  - **Region** (e.g., Europe, Asia, Middle East)
  - **Country** (mapped to cuisine style)
  - **Cuisine type** (Italian, Mexican, Indian, etc.)
  - **Dietary style**
- Nutrition-based sliders:
  - Calories range
  - Protein range
  - Fat range
  - Carbohydrates range


### Detailed Recipe Profile
- Image, title, cuisine, country, servings, time, rating.
- Ingredients list with serving-size adjuster.
- Step-by-step instructions.
- Nutrition summary (calories, fats, carbs) + detailed breakdown.
- Utensils and process timeline.

### Interactive Map Exploration
- Clickable world map showing cuisines by country
- Color-coded intensity based on **number of recipes**
- Hover tooltips with **country name + recipe count**
- Zoom and pan for detailed exploration
- Optional annotations for highlighting special cuisines

### Modern UI & UX
- Pre-built, responsive **HeroUI** components
- **Dark/light mode** toggle
- Mobile-friendly design
- Sticky navigation bar with quick links

### Developer & User Experience
- **Dynamic API integration** with FastAPI backend
- Paginated lists for large datasets
- Client-side routing for fast navigation
- Fully typed with **TypeScript**

## Roadmap
- Add user authentication (OAuth/JWT)
- Favorites & personal collections
- Recipe upload support
- Mobile app


## 📦 Setup & Installation

### 1. Clone the repo
```bash
git clone https://github.com/Huzaifa-Farooq/dishcovery.git
cd dishcovery
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set environment variables
Create .env.local:
```env
NEXT_PUBLIC_API_ENDPOINT=http://localhost:8000
```

### 4. Run the development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

