# Bookshelf

A personal bookshelf app built with Next.js 16, Supabase, and Clerk authentication.

## Full Setup Guide (from scratch)

### Step 1: Create the Next.js Project

```bash
npx create-next-app@latest bookshelf
cd bookshelf
```

Choose: TypeScript, Tailwind CSS, App Router, `src/` directory.

### Step 2: Create a Supabase Project

1. Go to [https://supabase.com/dashboard](https://supabase.com/dashboard)
2. Click **"New Project"**
3. Pick your organization, give it a name (e.g. `bookshelf`), set a database password, choose a region
4. Click **"Create new project"** and wait for it to provision

### Step 3: Connect Supabase to Claude Code via MCP

1. In the Supabase dashboard, open your project
2. In the top-right, click **"Connect to MCP"** (or go to **Project Settings > Claude / MCP**)
3. Copy the MCP connection JSON — it looks like this:

```json
{
  "mcpServers": {
    "supabase": {
      "type": "http",
      "url": "https://mcp.supabase.com/mcp?project_ref=YOUR_PROJECT_REF"
    }
  }
}
```

4. In your project root, create `.mcp.json` and paste that JSON:

```bash
cat > .mcp.json << 'EOF'
{
  "mcpServers": {
    "supabase": {
      "type": "http",
      "url": "https://mcp.supabase.com/mcp?project_ref=YOUR_PROJECT_REF"
    }
  }
}
EOF
```

5. Restart Claude Code. When you first use a Supabase tool, it will prompt you to authorize via a browser link — open it, log in, and approve.

### Step 4: Get Supabase API Keys for Your App

1. In the Supabase dashboard, go to **Project Settings > API**
2. Copy the **Project URL** and **anon/public key**
3. Add them to `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

### Step 5: Create a Clerk Application

1. Go to [https://clerk.com/dashboard](https://clerk.com/dashboard)
2. Sign up or log in
3. Click **"Create application"**
4. Name it (e.g. `Bookshelf`), choose sign-in methods (email, Google, GitHub, etc.)
5. Click **"Create"**
6. Go to **"API Keys"** in the left sidebar
7. Copy the two keys and add them to `.env.local`:

```
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
```

### Step 6: Install Clerk

```bash
npm install @clerk/nextjs
```

### Step 7: Add ClerkProvider to the Layout

Edit `src/app/layout.tsx`:

```tsx
import type { Metadata } from "next";
import { ClerkProvider, Show, UserButton } from "@clerk/nextjs";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bookshelf",
  description: "Your personal bookshelf",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html
        lang="en"
        className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      >
        <body className="min-h-full flex flex-col">
          <header className="flex items-center justify-between px-6 py-4 border-b">
            <span className="text-lg font-semibold">Bookshelf</span>
            <Show when="signed-in">
              <UserButton />
            </Show>
          </header>
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
```

### Step 8: Create the Proxy (Route Protection)

> **Note:** Next.js 16 renamed `middleware.ts` to `proxy.ts`.

Create `src/proxy.ts`:

```tsx
import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isPublicRoute = createRouteMatcher([
  "/sign-in(.*)",
  "/sign-up(.*)",
]);

export const proxy = clerkMiddleware(async (auth, request) => {
  if (!isPublicRoute(request)) {
    await auth.protect();
  }
});

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};
```

### Step 9: Create Sign-In and Sign-Up Pages

Create `src/app/sign-in/[[...sign-in]]/page.tsx`:

```tsx
import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="flex flex-1 items-center justify-center">
      <SignIn />
    </div>
  );
}
```

Create `src/app/sign-up/[[...sign-up]]/page.tsx`:

```tsx
import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <div className="flex flex-1 items-center justify-center">
      <SignUp />
    </div>
  );
}
```

### Step 10: Run the App

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) — you'll be redirected to the Clerk sign-in page. After signing in, you'll see the home page with a user button in the header.

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org) (App Router)
- **Database:** [Supabase](https://supabase.com) (Postgres)
- **Auth:** [Clerk](https://clerk.com)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com)
- **Language:** TypeScript
