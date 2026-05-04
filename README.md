# 📚 Digital Library

A seamless and modern web application designed to digitize the traditional library experience. Users can explore a vast collection of books, filter by categories, and borrow titles digitally.

## 🌐 Live URL

> _Deployment coming soon (Vercel)_

---

## ✨ Key Features

- 🔍 **Search & Filter** — Search books by title/author and filter by category (Tech, Science, Story)
- 📖 **Featured Books** — Curated homepage section showcasing top picks
- 🔐 **Authentication** — Email/Password login & registration + Google OAuth (via BetterAuth)
- 👤 **My Profile** — View and update your user information
- 📱 **Fully Responsive** — Works beautifully on mobile, tablet, and desktop
- ✨ **Apple Minimal Design** — Clean, modern UI with Neon Lime Green (#C8F400) accent color
- 🔒 **Private Routes** — Book Details & Profile pages protected for logged-in users only
- 🌀 **Scrolling Marquee** — Live announcement bar on the homepage

---

## 🛠 Tech Stack

| Technology | Purpose |
|---|---|
| **Next.js 16** | React framework with App Router |
| **Tailwind CSS v4** | Utility-first CSS framework |
| **HeroUI v3** | Modern UI component library |
| **BetterAuth** | Authentication (Email + Google OAuth) |
| **MongoDB + Mongoose** | Database for users & book data |
| **Lucide React** | Icon library |
| **React Hot Toast** | Toast notifications |
| **Swiper.js** | Carousel/slider components |
| **Framer Motion** | Animations |

---

## 📦 npm Packages Used

```bash
@heroui/react         # UI components
better-auth           # Authentication
mongoose              # MongoDB ORM
lucide-react          # Icons
react-hot-toast       # Toast notifications
swiper                # Carousel
framer-motion         # Animations
clsx                  # Conditional classnames
tailwind-merge        # Tailwind class merging
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- MongoDB Atlas account
- Google OAuth credentials (optional)

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/digital-library.git

# Navigate to the project folder
cd digital-library/library

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
```

### Environment Variables

Create a `.env.local` file in the root of the `library` directory:

```env
MONGODB_URI=your_mongodb_connection_string
BETTER_AUTH_SECRET=your_better_auth_secret
BETTER_AUTH_URL=http://localhost:3000
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

---

## 📁 Project Structure

```
src/
├── app/
│   ├── books/
│   │   ├── [id]/page.js     # Single book details (private)
│   │   └── page.js          # All books with search & filter
│   ├── login/page.js        # Login page
│   ├── register/page.js     # Registration page
│   ├── profile/
│   │   ├── page.js          # My profile (private)
│   │   └── update/page.js   # Update profile (private)
│   ├── layout.js            # Root layout
│   ├── page.js              # Home page
│   └── providers.jsx        # App providers
├── components/
│   ├── Navbar.jsx           # Navigation bar
│   └── Footer.jsx           # Footer
└── data/
    └── books.js             # 12 book objects (local data)
```

---

## 🎨 Design System

- **Primary Color:** Neon Lime Green `#C8F400`
- **Background:** Pure White `#FFFFFF`
- **Text:** Black `#000000`
- **Fonts:** Clash Display (headings) + Poppins (body)
- **Style:** Apple-inspired minimal with clean whitespace

---

## 👨‍💻 Author

Built with ❤️ as part of a web development assignment.
