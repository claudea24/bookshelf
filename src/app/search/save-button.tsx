"use client";

import { useActionState } from "react";
import { saveBookFromSearch } from "../actions";

export function SaveButton({
  title,
  author,
  coverUrl,
  openlibraryKey,
  signedIn,
}: {
  title: string;
  author: string;
  coverUrl: string;
  openlibraryKey: string;
  signedIn: boolean;
}) {
  const [state, formAction, pending] = useActionState(saveBookFromSearch, {
    success: false,
    message: "",
  });

  if (!signedIn) {
    return (
      <a
        href="/sign-in"
        className="inline-flex items-center gap-1 text-xs font-medium text-amber-600 hover:text-amber-700 dark:text-amber-400 dark:hover:text-amber-300 transition-colors"
      >
        Sign in to save
      </a>
    );
  }

  if (state.message) {
    return (
      <p
        className={`text-xs font-medium ${state.success ? "text-green-600 dark:text-green-400" : "text-red-500 dark:text-red-400"}`}
      >
        {state.success ? "Added!" : state.message}
      </p>
    );
  }

  return (
    <form action={formAction}>
      <input type="hidden" name="title" value={title} />
      <input type="hidden" name="author" value={author} />
      <input type="hidden" name="coverUrl" value={coverUrl} />
      <input type="hidden" name="openlibraryKey" value={openlibraryKey} />
      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600 hover:text-amber-700 disabled:opacity-50 transition-colors dark:text-amber-400 dark:hover:text-amber-300"
      >
        {pending ? "Saving..." : "+ Add to Bookshelf"}
      </button>
    </form>
  );
}
