import { createClient } from "@supabase/supabase-js";
import { auth } from "@clerk/nextjs/server";

// Server-side Supabase client that uses Clerk's session token for RLS
export async function createClerkSupabaseClient() {
  const { getToken } = await auth();

  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      accessToken: async () => {
        return (await getToken({ template: "supabase" })) ?? "";
      },
    }
  );
}
