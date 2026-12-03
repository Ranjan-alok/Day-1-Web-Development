
document.addEventListener("DOMContentLoaded", () => {

  const filter = document.getElementById("filter");
  const bookmarkBtn = document.getElementById("bookmarkBtn");
  const userInput = document.getElementById("userInput");
  const status = document.getElementById("status");

  // 1. Restore saved filter
  filter.value = localStorage.getItem("savedFilter") || "";

  // Save filter whenever it changes
  filter.addEventListener("change", () => {
    localStorage.setItem("savedFilter", filter.value);
    status.textContent = "Filter saved!";
  });

  // 2. Restore bookmarks
  let bookmarks = JSON.parse(
    localStorage.getItem("bookmarks") || "[]"
  );

  const item = "Sample Bookmark";

  function updateBookmarkButton() {
    bookmarkBtn.textContent = bookmarks.includes(item)
      ? "Remove Bookmark"
      : "Add Bookmark";
  }

  updateBookmarkButton();

  bookmarkBtn.addEventListener("click", () => {
    if (bookmarks.includes(item)) {
      bookmarks = bookmarks.filter(b => b !== item);
    } else {
      bookmarks.push(item);
    }

    localStorage.setItem(
      "bookmarks",
      JSON.stringify(bookmarks)
    );

    updateBookmarkButton();
    status.textContent = "Bookmark updated!";
  });

  // 3. Restore user input from sessionStorage
  userInput.value = sessionStorage.getItem("userInput") || "";

  // Save input during the current browser session
  userInput.addEventListener("input", () => {
    sessionStorage.setItem("userInput", userInput.value);
  });

});
