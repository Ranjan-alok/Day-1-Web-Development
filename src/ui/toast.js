export function showToast(message, type = "info") {
  if (
    typeof message !== "string" ||
    message.trim().length === 0 ||
    message.length > 300
  ) {
    throw new TypeError("Invalid toast message");
  }

  const allowedTypes = ["success", "error", "info"];
  const safeType = allowedTypes.includes(type) ? type : "info";
  const container = document.getElementById("toastContainer");

  if (!container) throw new Error("Toast container not found");

  const toast = document.createElement("div");
  toast.className = `toast ${safeType}`;
  toast.setAttribute("role", safeType === "error" ? "alert" : "status");
  toast.textContent = message;
  container.appendChild(toast);

  const removeToast = () => {
    toast.classList.add("removing");
    toast.addEventListener("animationend", () => toast.remove(), { once: true });
    // Fallback for reduced-motion or environments that do not fire animationend.
    setTimeout(() => toast.remove(), 350);
  };

  const timer = setTimeout(removeToast, 3000);
  toast.addEventListener("mouseenter", () => clearTimeout(timer), { once: true });
}