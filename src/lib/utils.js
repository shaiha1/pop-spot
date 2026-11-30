import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}


export const isIframe = window.self !== window.top;

// Format a stored date ('YYYY-MM-DD' or an ISO timestamp) in the Israeli
// format dd/mm/yyyy, e.g. 28/11/2026. Never show the raw ISO string or a
// US mm/dd/yyyy date to users.
export function formatDateIL(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr.length === 10 ? `${dateStr}T00:00:00` : dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('he-IL', { day: '2-digit', month: '2-digit', year: 'numeric' });
}
