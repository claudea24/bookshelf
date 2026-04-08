"use server";

import { createClerkSupabaseClient } from "@/lib/supabase";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function addBook(formData: FormData) {
  const supabase = await createClerkSupabaseClient();

  const { error } = await supabase.from("books").insert({
    title: formData.get("title") as string,
    author: formData.get("author") as string,
    status: (formData.get("status") as string) || "to_read",
  });

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/my-books");
}

export async function saveBookFromSearch(
  _prev: { success: boolean; message: string },
  formData: FormData
): Promise<{ success: boolean; message: string }> {
  const { userId } = await auth();
  if (!userId) {
    redirect("/sign-in");
  }

  const supabase = await createClerkSupabaseClient();

  const title = formData.get("title") as string;
  const author = formData.get("author") as string;
  const coverUrl = formData.get("coverUrl") as string;
  const openlibraryKey = formData.get("openlibraryKey") as string;

  // Check if already saved
  const { data: existing } = await supabase
    .from("books")
    .select("id")
    .eq("openlibrary_key", openlibraryKey)
    .maybeSingle();

  if (existing) {
    return { success: false, message: "Already in your bookshelf" };
  }

  const { error } = await supabase.from("books").insert({
    title,
    author,
    cover_url: coverUrl || null,
    openlibrary_key: openlibraryKey,
    status: "to_read",
  });

  if (error) {
    return { success: false, message: error.message };
  }

  revalidatePath("/my-books");
  return { success: true, message: `"${title}" added to your bookshelf!` };
}

export async function deleteBook(formData: FormData) {
  const supabase = await createClerkSupabaseClient();

  const { error } = await supabase
    .from("books")
    .delete()
    .eq("id", Number(formData.get("id")));

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/");
}
