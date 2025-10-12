# 🍕 Food Ordering App

A modern, full-stack food ordering application built with Next.js 15, featuring a beautiful UI, internationalization support, and complete e-commerce functionality.

## 📋 Overview

This food ordering application provides a seamless experience for browsing menus, customizing orders, and managing food deliveries. Built with the latest web technologies, it offers a responsive design, multi-language support, and robust state management.

## ✨ Features

### Core Functionality
- **Product Catalog**: Browse food items organized by categories
- **Customization Options**: Select sizes (Small, Medium, Large) and add extra ingredients
- **Shopping Cart**: Add, remove, and manage items with real-time updates
- **Order Management**: Complete checkout process with user information and delivery details
- **User Authentication**: Secure user accounts with profile management

### Technical Features
- **Internationalization (i18n)**: Full support for Arabic and English languages with RTL/LTR layouts
- **State Management**: Redux Toolkit for efficient global state handling
- **Database Integration**: PostgreSQL with Prisma ORM for data persistence
- **Modern UI**: Built with Radix UI components and Tailwind CSS
- **Animations**: Smooth transitions using Framer Motion
- **Type Safety**: Full TypeScript implementation
- **Responsive Design**: Mobile-first approach with modern UX practices

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 15.5.3 (App Router with Turbopack)
- **UI Library**: React 19.1.0
- **Styling**: Tailwind CSS 4 with custom animations
- **Components**: Radix UI (Dialog, Checkbox, Radio Group, Label)
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **State Management**: Redux Toolkit with React-Redux

### Backend
- **Database**: PostgreSQL
- **ORM**: Prisma 6.16.2
- **API**: Next.js API Routes

### Internationalization
- **i18n**: Custom implementation with negotiator and @formatjs/intl-localematcher
- **Supported Languages**: Arabic (default), English

### Development Tools
- **Language**: TypeScript 5.9.2
- **Linting**: ESLint with Next.js config
- **Package Manager**: npm/yarn/pnpm/bun

## 📁 Project Structure

```
food_ordering_app/
├── prisma/
│   ├── migrations/          # Database migrations
│   └── schema.prisma        # Database schema
├── public/                  # Static assets
├── src/
│   ├── app/                 # Next.js app router pages
│   │   └── [locale]/        # Internationalized routes
│   ├── components/          # React components
│   │   ├── header/          # Navigation and cart
│   │   ├── menu/            # Product display
│   │   ├── ui/              # Reusable UI components
│   │   ├── about/           # About section
│   │   ├── contact/         # Contact section
│   │   └── footer/          # Footer component
│   ├── dictionaries/        # Translation files (ar.json, en.json)
│   ├── redux/               # Redux store and slices
│   ├── lib/                 # Utility functions
│   ├── types/               # TypeScript type definitions
│   ├── constants/           # App constants and enums
│   ├── server/              # Server-side utilities
│   ├── providers/           # Context providers
│   ├── middleware.ts        # Next.js middleware (i18n routing)
│   └── i18n.config.ts       # i18n configuration
└── package.json
```

## 🗄️ Database Schema

The application uses the following main models:
- **Product**: Food items with name, description, image, pricing, and category
- **Category**: Product categorization
- **Size**: Product size variations (Small, Medium, Large)
- **Extra**: Additional ingredients (Cheese, Pepperoni, Mushrooms, etc.)
- **User**: Customer accounts with delivery information
- **Order**: Order records with payment status and delivery details
- **OrderProduct**: Junction table linking orders to products with quantities

## 🚀 Getting Started

### Prerequisites

- Node.js 20.x or higher
- PostgreSQL database
- npm, yarn, pnpm, or bun package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd food_ordering_app
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   # or
   bun install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/food_ordering_db"
   ```

4. **Set up the database**
   ```bash
   # Generate Prisma client
   npx prisma generate
   
   # Run migrations
   npx prisma migrate dev
   
   # (Optional) Seed the database
   npx prisma db seed
   ```

5. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   # or
   bun dev
   ```

6. **Open the application**
   
   Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

### Development

- The app uses **Turbopack** for faster builds and hot module replacement
- Pages auto-update as you edit files in the `src/app` directory
- Components are located in `src/components`
- Add new translations in `src/dictionaries/ar.json` and `src/dictionaries/en.json`

## 🌐 Internationalization

The app supports multiple languages with automatic locale detection:

- **Default Language**: Arabic (ar)
- **Available Languages**: Arabic (ar), English (en)
- **Features**:
  - Automatic language detection from browser settings
  - URL-based locale routing (`/ar/...`, `/en/...`)
  - RTL support for Arabic
  - Language switcher in the header

## 📦 Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🏗️ Architecture

### State Management
The application uses **Redux Toolkit** for centralized state management:
- Cart state management
- User session handling
- Order tracking
- UI state (modals, loading states)

### Routing
- **App Router**: Next.js 15 App Router with file-based routing
- **Internationalized Routes**: Automatic locale detection and routing via middleware
- **Dynamic Routes**: Product and category pages with dynamic parameters

### Data Flow
1. Client requests data through React components
2. Server components fetch data using Prisma
3. API routes handle mutations (create, update, delete)
4. Redux manages client-side state
5. Real-time updates via optimistic UI patterns

## 🎨 UI Components

Built with **shadcn/ui** principles using:
- **Radix UI**: Accessible, unstyled component primitives
- **Tailwind CSS**: Utility-first styling
- **Framer Motion**: Smooth animations and transitions
- **Lucide Icons**: Modern, consistent iconography

## 🔒 Environment Variables

Required environment variables:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/food_ordering_db"

# Add other variables as needed
# NEXT_PUBLIC_API_URL=
# NEXT_PUBLIC_STRIPE_KEY=
```

## 📚 Learn More

### Next.js Resources
- [Next.js Documentation](https://nextjs.org/docs) - Learn about Next.js features and API
- [Learn Next.js](https://nextjs.org/learn) - Interactive Next.js tutorial
- [Next.js GitHub](https://github.com/vercel/next.js) - Feedback and contributions welcome

### Related Technologies
- [Prisma Documentation](https://www.prisma.io/docs) - Database ORM
- [Redux Toolkit](https://redux-toolkit.js.org/) - State management
- [Tailwind CSS](https://tailwindcss.com/docs) - Styling framework
- [Radix UI](https://www.radix-ui.com/) - UI components

## 🚀 Deployment

### Vercel (Recommended)

The easiest way to deploy is using the [Vercel Platform](https://vercel.com/new):

1. Push your code to GitHub/GitLab/Bitbucket
2. Import your repository to Vercel
3. Configure environment variables
4. Deploy automatically

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- **Docker**: Use the included Dockerfile (if available)
- **AWS**: Deploy to AWS Amplify or EC2
- **Railway**: One-click deployment with database
- **DigitalOcean**: App Platform deployment

**Important**: Ensure your PostgreSQL database is accessible from your deployment platform.

## 📝 License

This project is licensed under the ISC License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Contact

For questions or support, please open an issue in the repository.
