# 🛍️ TokoKu - E-commerce Frontend

A modern, responsive e-commerce frontend built with Next.js 16, TypeScript, and Tailwind CSS.

## ✨ Features

- 🎨 Modern and responsive UI
- 🛒 Shopping cart with local persistence
- 🔐 User authentication (login/register)
- 📦 Product catalog with categories
- 🔍 Product search functionality
- 💳 Complete checkout flow
- 📱 Mobile-first design with bottom navigation
- ⚡ Server-side rendering for SEO
- 🎯 State management with Zustand
- 🔄 Data fetching with SWR
- ✅ Form validation with React Hook Form & Zod

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **State Management**: Zustand
- **Data Fetching**: SWR
- **Form Handling**: React Hook Form + Zod
- **HTTP Client**: Axios
- **Image Optimization**: Next.js Image

## 📁 Project Structure

```
src/
├── app/                      # Next.js App Router pages
│   ├── (shop)/              # Shop routes
│   │   ├── page.tsx         # Homepage
│   │   ├── category/[id]/   # Category pages
│   │   ├── product/[id]/    # Product detail pages
│   │   ├── cart/            # Shopping cart
│   │   └── checkout/        # Checkout flow
│   ├── login/               # Login page
│   ├── register/            # Registration page
│   ├── account/             # User account
│   └── layout.tsx           # Root layout
├── components/
│   ├── layout/              # Header, Footer, Navigation
│   ├── product/             # Product components
│   ├── cart/                # Cart components
│   ├── home/                # Homepage components
│   └── ui/                  # Reusable UI components
├── lib/
│   ├── api/                 # API client functions
│   ├── stores/              # Zustand stores
│   ├── hooks/               # Custom hooks
│   └── utils/               # Helper functions
└── types/                   # TypeScript interfaces
```

## 🚀 Getting Started

### Prerequisites

- Node.js 20+
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd klampis-fe
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file:
```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 📱 Responsive Design

- **Desktop (≥1024px)**: Full header with navigation, 3-4 column product grid
- **Tablet (768px-1023px)**: Adjusted header, 2-3 column grid
- **Mobile (<768px)**: Hamburger menu, 1-2 column grid, bottom navigation bar

## 🔌 API Integration

The frontend expects a backend API with the following endpoints:

- **Authentication**: `/api/auth/*`
- **Categories**: `/api/categories/*`
- **Products**: `/api/products/*`
- **Cart**: `/api/cart/*`
- **Orders**: `/api/orders/*`
- **Banners**: `/api/banners/*`

See `documentation/api.md` for detailed API specifications.

## 🎨 Customization

### Colors

Edit `tailwind.config.ts` to customize the color scheme:

```typescript
theme: {
  extend: {
    colors: {
      primary: {
        // Your custom colors
      },
    },
  },
}
```

### Branding

- Update logo in `src/components/layout/Header.tsx`
- Modify site metadata in `src/app/layout.tsx`
- Change favicon in `src/app/favicon.ico`

## 📦 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project to Vercel
3. Configure environment variables
4. Deploy!

### Other Platforms

```bash
npm run build
npm start
```

## 🤝 Contributing

This is a portfolio project. Feel free to fork and customize for your own use!

## 📄 License

MIT License - feel free to use this project for your portfolio or learning purposes.

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- All the open-source libraries used in this project

---

Built with ❤️ by [Your Name]
