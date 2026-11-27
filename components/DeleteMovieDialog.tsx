"use client";
/**
 * Author: Mary Ann Coloma
 * Date: 2026-11-27
 * Description: DeleteMovieDialog is a small popup that asks the admin to confirm
 * before a movie is deleted. It takes a message, a confirm callback, and a
 * cancel callback as input. Nothing is changed until the admin clicks the Delete
 * button; Cancel simply closes the popup. It displays the message with Cancel
 * and Delete buttons, and disables them while the request is running.
 */

interface DeleteMovieDialogProps {
  message: string;
  busy?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function DeleteMovieDialog({
  message,
  busy,
  onConfirm,
  onCancel,
}: DeleteMovieDialogProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-sm space-y-4 rounded-lg bg-white p-6 text-gray-900 shadow-xl">
        <p>{message}</p>
        <div className="flex justify-end gap-2">
          <button
            onClick={onCancel}
            disabled={busy}
            className="rounded border px-4 py-2"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={busy}
            className="rounded bg-red-600 px-4 py-2 text-white disabled:opacity-50"
          >
            {busy ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}
