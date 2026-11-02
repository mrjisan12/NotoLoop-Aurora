# NoteLoop 📚✨

> **Bangladesh's Premier Student Knowledge & Resource Marketplace**  
> *Find your people. Find your resources. Study with students who have already been there.*

---

## 🌟 Overview

**NoteLoop** is a modern, responsive, and student-first peer-to-peer academic marketplace tailored specifically for Bangladeshi higher education and English Medium students. 

From North South University (NSU) and BRAC University to IUB, AIUB, DU, and CAIE/Edexcel A/O-Levels, NoteLoop enables students to buy, sell, preview, and review high-yield lecture notes, midterm formula sheets, exam question banks, and admission guides. It also integrates **LoopAI**, an intelligent AI study companion that provides document querying, summarization, and exam preparation assistance.

---

## ✨ Key Features

### 1. 🏠 Aurora Landing Page (`/`)
- **Hero Search & Discovery**: Dynamic multi-query search bar supporting course codes (e.g. `CSE110`, `ACT201`), subject names, universities, and creators.
- **Quick-Navigation Cards**: Quick shortcuts to Explore, Marketplace, LoopAI, and Admissions.
- **Popular Student Stores**: Verified senior creators with follower counts, sales volume, and ratings.
- **Trending Resources**: Compact A4 paper-style preview cards showing page counts, course badges, ratings, and instant purchase prices in BDT (৳).
- **Campus & Level Directory**: Interactive pills for top Bangladeshi universities (NSU, BRAC, IUB, AIUB, EWU, ULAB, DU, UIU, DIU) and school levels (O-Level, A-Level, University).

### 2. 🛒 Marketplace & Filter Catalog (`/resources`)
- **Minimalist Clean Theme**: High-contrast white card catalog with horizontal resource previews.
- **Interactive Collapsible Filter Sidebar**:
  - Filter by University, Academic Level, Subject/Department, Document Type.
  - Price range slider (up to ৳500+) and minimum star rating selector.
- **Multi-Sort Options**: Sort by Most Popular, Price (Low to High / High to Low), Highest Rated, and Newest.

### 3. 📄 Resource Details & Watermarked Preview (`/resources/[slug]`)
- **Watermarked Document Previewer**: Multi-page sheet preview with diagonal watermarking, zoom controls, and thumbnail pagination.
- **Checkout Modal**: Instant simulated checkout supporting local Bangladeshi mobile financial services (**bKash**, **Nagad**, **Rocket**) and Credit/Debit Cards.
- **Academic Checklist**: "What's Included" breakdown, syllabus coverage, and document metadata (file format, page count, language).
- **Creator Mini-Profile**: Link to the seller's storefront and direct access to query the document in LoopAI.

### 4. 🏪 Student Storefronts (`/stores/[username]` & `/stores/create`)
- **Creator Hub**: Custom header banner, university department badge, verified checkmark, follower count, and bio.
- **Categorized Tabs**: Overview, Lecture Notes, Question Banks, Study Guides, and Student Reviews.
- **Store Creation Wizard (`/stores/create`)**: Multi-step onboarding form allowing students to launch their store in seconds.

### 5. 🤖 LoopAI Study Companion (`/ai-chat`)
- **Immersive Chat Canvas**: Dark navy study interface with suggested prompts (*"Summarize my notes"*, *"Generate practice MCQs"*, *"Explain like I'm 15"*, *"Create a 7-day study plan"*).
- **Document Uploader**: Modal supporting slide and note attachments for contextual querying.

### 6. 💼 Seller Workspace & Dashboard (`/account/...`)
- **Seller Dashboard (`/account/dashboard`)**: Key KPI metric cards (Total Earnings in ৳, Total Sales, Downloads, Conversion Rate), interactive Recharts revenue analytics, and quick status toggling.
- **My Resources (`/account/my-resources`)**: Manage course notes, change active marketplace status, and adjust pricing.
- **My Purchases (`/account/my-purchases`)**: Instant access to purchased notes with a full unlocked in-browser reader modal and download actions.
- **Transactions (`/account/transactions`)**: Dual-ledger table tracking both sales earnings and purchase payments.

### 7. 🔐 Interactive Authentication (`/login`, `/signup`, `/forgot-password`)
- **Segmented Button Switcher**: Switch seamlessly between **Sign In** and **Sign Up** without full page reloads.
- **Demo Account Ready**: Pre-populated student accounts for instant evaluation.
- **Password Recovery**: Clean password reset flow (`/forgot-password`).

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (Turbopack, App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **UI & Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Data Visualization**: [Recharts](https://recharts.org/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Package Manager**: [Bun](https://bun.sh/) (supports npm / pnpm / yarn)

---

## 📂 Project Architecture

```plaintext
notoloop-aurora/
├── public/                 # Static assets & icons
├── src/
│   ├── app/
│   │   ├── (ai)/           # LoopAI workspace routes (/ai-chat)
│   │   ├── (auth)/         # Auth routes (/login, /signup, /forgot-password)
│   │   ├── (dashboard)/    # Seller & student dashboard (/account/*)
│   │   ├── (public)/       # Public routes (Landing, /resources, /stores)
│   │   ├── globals.css     # Tailwind CSS base and theme rules
│   │   └── layout.tsx      # Root application layout & providers
│   ├── components/
│   │   ├── cards/          # ResourceCard, StudentStoreCard, UniversityBadge
│   │   ├── shared/         # Navbar, Footer, MobileNav, AccountSidebar
│   │   └── ui/             # Button, Badge, Modal, Toast
│   ├── constants/
│   │   └── mockData.ts     # Realistic mock data for universities & notes
│   ├── context/
│   │   └── AuthContext.tsx # User session state & local storage synchronization
│   └── types/
│       └── index.ts        # TypeScript interfaces and domain models
├── .gitignore              # Environment & build ignores
├── bun.lock                # Bun lockfile
├── next.config.ts          # Next.js configuration
├── package.json            # Scripts & dependencies
└── tsconfig.json           # TypeScript configuration
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have one of the following package managers installed:
- [Bun](https://bun.sh/) (Recommended: v1.1+)
- [Node.js](https://nodejs.org/) (v20.x or higher) and [npm](https://www.npmjs.com/)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/notoloop-aurora.git
   cd notoloop-aurora
   ```

2. **Install dependencies:**
   ```bash
   bun install
   # or
   npm install
   ```

3. **Start the local development server:**
   ```bash
   bun dev
   # or
   npm run dev
   ```

4. **Open the application:**
   Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🧪 Available Scripts

| Script | Command | Description |
| :--- | :--- | :--- |
| `dev` | `bun dev` | Starts the Next.js development server with Turbopack |
| `build` | `bun run build` | Compiles and prerenders all pages for production |
| `start` | `bun start` | Starts the production Next.js server |
| `lint` | `bun run lint` | Runs ESLint to check for code quality and errors |

---

## 🇧🇩 Localization & Payment Gateway Support

All monetary units are natively formatted in **Bangladeshi Taka (৳ BDT)**. Mock checkout integrations cover:
- 📱 **bKash**
- 📱 **Nagad**
- 📱 **Rocket**
- 💳 **Visa / Mastercard / AMEX**

---

## 📄 License

This project is licensed under the [MIT License](LICENSE). Built for Bangladeshi students with ❤️ in Dhaka.
