export function showLoading() {
  const container = document.getElementById("loadingContainer");
  if (!container) return;

  container.replaceChildren();
  for (let index = 0; index < 6; index += 1) {
    const skeleton = document.createElement("div");
    skeleton.className = "skeleton";
    skeleton.setAttribute("aria-hidden", "true");
    container.appendChild(skeleton);
  }
}

export function hideLoading() {
  document.getElementById("loadingContainer")?.replaceChildren();
}