# replit.md

## Overview

This is an Arabic-language portfolio and services website for a web developer/freelancer. The application showcases services (web development, WordPress, digital menus), displays project portfolio items, and provides a contact form that redirects users to WhatsApp for direct communication. The site uses a dark theme with RTL (right-to-left) layout for Arabic content.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with CSS variables for theming
- **UI Components**: shadcn/ui component library (Radix UI primitives)
- **Animations**: Framer Motion for smooth transitions
- **Build Tool**: Vite with React plugin

### Backend Architecture
- **Runtime**: Node.js with Express 5
- **Language**: TypeScript (ESM modules)
- **API Pattern**: RESTful endpoints defined in `shared/routes.ts`
- **Build**: esbuild for production bundling

### Data Storage
- **Database**: PostgreSQL
- **ORM**: Drizzle ORM with Zod schema validation
- **Schema Location**: `shared/schema.ts` (shared between client/server)
- **Migrations**: Drizzle Kit with `db:push` command

### Project Structure
```
├── client/          # React frontend
│   ├── src/
│   │   ├── components/   # UI components
│   │   ├── pages/        # Route pages
│   │   ├── hooks/        # Custom React hooks
│   │   └── lib/          # Utilities
├── server/          # Express backend
│   ├── index.ts     # Entry point
│   ├── routes.ts    # API routes
│   ├── storage.ts   # Database operations
│   └── db.ts        # Database connection
├── shared/          # Shared code (schema, routes)
└── script/          # Build scripts
```

### Key Design Decisions
1. **Monorepo Structure**: Client and server share TypeScript schemas via `shared/` directory
2. **RTL Support**: HTML configured with `dir="rtl"` and `lang="ar"` for Arabic layout
3. **WhatsApp Integration**: Contact form redirects to WhatsApp API rather than storing messages (client-side only)
4. **Dark Theme**: CSS variables in `index.css` define a dark color palette with primary blue (#0056b3)
5. **Path Aliases**: `@/` maps to client/src, `@shared/` maps to shared directory

## External Dependencies

### Database
- **PostgreSQL**: Connected via `DATABASE_URL` environment variable
- **Connection**: pg Pool with Drizzle ORM wrapper

### Third-Party Services
- **WhatsApp Business API**: Contact form opens `wa.me` links for direct messaging (phone: 249903670585)
- **Google Fonts**: Cairo font for Arabic text, DM Sans, Fira Code, Geist Mono

### Key NPM Packages
- `drizzle-orm` / `drizzle-kit`: Database ORM and migrations
- `@tanstack/react-query`: Server state management
- `framer-motion`: Animation library
- `lucide-react`: Icon library
- `wouter`: Lightweight routing
- `zod`: Schema validation
- Full shadcn/ui component suite via Radix UI primitives

### Environment Variables Required
- `DATABASE_URL`: PostgreSQL connection string