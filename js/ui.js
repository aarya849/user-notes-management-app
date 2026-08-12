const elements = {
  notesContainer: document.getElementById("notesContainer"),
  emptyState: document.getElementById("emptyState"),
  emptyTitle: document.getElementById("emptyTitle"),
  emptyMessage: document.getElementById("emptyMessage"),
  noteCount: document.getElementById("allCount"),
  pinnedCount: document.getElementById("pinnedCount"),
  favoriteCount: document.getElementById("favoriteCount"),
  categoryList: document.getElementById("categoryList"),
  statTotal: document.getElementById("statTotal"),
  statPinned: document.getElementById("statPinned"),
  statFavorites: document.getElementById("statFavorites"),
  statCategories: document.getElementById("statCategories"),
  pageTitle: document.getElementById("pageTitle"),
  profileName: document.getElementById("profileName"),
  profileAvatar: document.getElementById("profileAvatar"),
  noteCategory: document.getElementById("noteCategory"),
  charCount: document.getElementById("charCount"),
  toast: document.getElementById("toast")
};

let toastTimer;

function escapeForText(value) {
  return String(value);
}

function formatDate(timestamp) {
  return new Date(timestamp).toLocaleString([], {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

function renderCategoryOptions(categories, selected = "") {
  elements.noteCategory.innerHTML = categories
    .map((category) =>
      `<option value="${escapeAttribute(category)}" ${category === selected ? "selected" : ""}>${escapeForText(category)}</option>`
    )
    .join("");
}

function renderCategories(categories, currentView, currentCategory) {
  elements.categoryList.innerHTML = categories.map((category) => `
    <button class="category-item ${currentView === "category" && currentCategory === category ? "active" : ""}"
            data-category="${escapeAttribute(category)}">
      ${escapeForText(category)}
    </button>
  `).join("");
}

function renderStats(stats) {
  elements.statTotal.textContent = stats.total;
  elements.statPinned.textContent = stats.pinned;
  elements.statFavorites.textContent = stats.favorites;
  elements.statCategories.textContent = stats.categories;

  elements.noteCount.textContent = stats.total;
  elements.pinnedCount.textContent = stats.pinned;
  elements.favoriteCount.textContent = stats.favorites;
}

function renderProfile(profile) {
  const name = profile.name || "Aarya";
  elements.profileName.textContent = name;
  elements.profileAvatar.textContent = name.charAt(0).toUpperCase();
}

function renderNotes(notes) {
  elements.notesContainer.innerHTML = notes.map((note) => {
    const tags = (note.tags || [])
      .map((tag) => `<span class="tag">#${escapeForText(tag)}</span>`)
      .join("");

    return `
      <article class="note-card ${note.pinned ? "pinned" : ""}" data-id="${note.id}">
        <div class="note-top">
          <h3>${escapeForText(note.title)}</h3>
          <div>
            ${note.pinned ? '<span title="Pinned">📌</span>' : ""}
            ${note.favorite ? '<span title="Favorite">★</span>' : ""}
          </div>
        </div>

        <p class="note-content">${escapeForText(note.content)}</p>

        <div class="note-meta">
          <span class="tag category-tag">${escapeForText(note.category)}</span>
          ${tags}
        </div>

        <div class="note-footer">
          <span class="note-date">Updated ${formatDate(note.updatedAt)}</span>
          <div class="note-actions">
            <button class="note-action edit-note" title="Edit note" data-action="edit">✎</button>
            <button class="note-action toggle-pin" title="${note.pinned ? "Unpin" : "Pin"} note" data-action="pin">📌</button>
            <button class="note-action toggle-favorite" title="${note.favorite ? "Remove favorite" : "Favorite"}" data-action="favorite">★</button>
            <button class="note-action delete delete-note" title="Delete note" data-action="delete">⌫</button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function updateEmptyState(hasResults, hasNotes, view, query) {
  if (hasResults) {
    elements.emptyState.classList.add("hidden");
    return;
  }

  elements.emptyState.classList.remove("hidden");

  if (!hasNotes) {
    elements.emptyTitle.textContent = "No notes yet";
    elements.emptyMessage.textContent = "Create your first note and start organizing your ideas.";
  } else if (query) {
    elements.emptyTitle.textContent = "No matching notes";
    elements.emptyMessage.textContent = "Try a different search term or clear the search.";
  } else {
    elements.emptyTitle.textContent = view === "pinned"
      ? "Nothing is pinned"
      : view === "favorites"
        ? "No favorite notes"
        : "Nothing here yet";
    elements.emptyMessage.textContent = "Your notes will appear here when they match this view.";
  }
}

function setActiveView(view, category) {
  document.querySelectorAll(".nav-item[data-view]").forEach((button) => {
    button.classList.toggle("active", button.dataset.view === view && !category);
  });

  document.querySelectorAll(".category-item").forEach((button) => {
    button.classList.toggle("active", button.dataset.category === category);
  });

  if (category) {
    elements.pageTitle.textContent = category;
  } else if (view === "pinned") {
    elements.pageTitle.textContent = "Pinned";
  } else if (view === "favorites") {
    elements.pageTitle.textContent = "Favorites";
  } else {
    elements.pageTitle.textContent = "All Notes";
  }
}

function showToast(message, actionText = "", actionHandler = null) {
  elements.toast.innerHTML = "";

  const text = document.createElement("span");
  text.textContent = message;
  elements.toast.appendChild(text);

  if (actionText && actionHandler) {
    const action = document.createElement("button");
    action.textContent = actionText;
    action.className = "toast-action";
    action.style.marginLeft = "12px";
    action.style.border = "0";
    action.style.background = "transparent";
    action.style.color = "#c7c4ff";
    action.style.fontWeight = "800";
    action.addEventListener("click", () => {
      actionHandler();
      hideToast();
    });
    elements.toast.appendChild(action);
  }

  elements.toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(hideToast, 3500);
}

function hideToast() {
  elements.toast.classList.remove("show");
}

function escapeAttribute(value) {
  return String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
}
