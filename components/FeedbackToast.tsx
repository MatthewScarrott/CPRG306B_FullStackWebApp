"use client";
/**
 * Author: Mary Ann Coloma
 * Date: 2026-11-27
 * Description: FeedbackToast shows a short success or error message after an
 * add, edit, or delete. It takes a message object (text and type) and an
 * onDismiss callback as input. A timer started in useEffect dismisses the
 * message automatically after four seconds. It displays a green box for success
 * or a red box for errors in the corner of the screen.
 */

import { useEffect } from "react";

export interface FeedbackMessage {
  text: string;
  type: "success" | "error";
}

export default function FeedbackToast({
  message,
  onDismiss,
}: {
  message: FeedbackMessage | null;
  onDismiss: () => void;
}) {
  // --- Auto-dismiss after 4 seconds ---
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(onDismiss, 4000);
    return () => clearTimeout(timer);
  }, [message, onDismiss]);

  if (!message) return null;
  const color = message.type === "success" ? "bg-green-600" : "bg-red-600";

  return (
    <div
      role="status"
      className={`fixed bottom-4 right-4 z-[60] rounded px-4 py-3 text-white shadow-lg ${color}`}
    >
      {message.text}
    </div>
  );
}
