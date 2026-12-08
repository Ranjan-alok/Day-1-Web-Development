export function validateSearchInput(value) {
  if (typeof value !== "string") {
    return { valid: false, message: "Search must be text." };
  }

  const trimmed = value.trim();

  if (!trimmed) {
    return { valid: false, message: "Please enter a search term." };
  }

  if (trimmed.length > 100) {
    return { valid: false, message: "Search must be 100 characters or fewer." };
  }

  // Reject control characters while allowing normal Unicode names and spaces.
  if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(trimmed)) {
    return { valid: false, message: "Search contains unsupported characters." };
  }

  return { valid: true, value: trimmed, message: "" };
}