let state = {
  notes: getNotes(),
  categories: getCategories(),
  profile: getProfile(),
  theme: getTheme(),
  view: "all",
  category: "",
  search: "",
  sort: "updated-desc",
  lastDeleted: null
};

const noteModal = document.getElementById("noteModal");
const profileModal = document.getElementById("profileModal");
const categoryModal = document.getElementById("categoryModal");

const noteForm = document.getElementById("noteForm");
const noteId = document.getElementById("noteId");
const noteTitle = document.getElementById("noteTitle");
const noteContent = document.getElementById("noteContent");
const noteCategory = document.getElementById("noteCategory");
const noteTags = document.getElementById("noteTags");
const notePinned = document.getElementById("notePinned");
const noteFavorite = document.getElementById("noteFavorite");
const noteSearch = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const formError = document.getElementById("formError");
const modalTitle = document.getElementById("modalTitle");

function applyTheme() {
  document.body.classList.toggle("dark", state.theme === "dark");
  document.getElementById("themeIcon").textContent = state.theme === "dark" ? "☀" : "☾";
}

function refresh() {
  const filtered = filterNotes(state.notes, state.view, state.category)
    .filter((note) => matchesSearch(note, state.search));

  const sorted = sortNotes(filtered, state.sort);
  const stats = getStats(state.notes, state.categories);

  renderNotes(sorted);
  renderStats(stats);
  renderProfile(state.profile);
  renderCategories(state.categories, state.view, state.category);
  renderCategoryOptions(state.categories, noteCategory.value || state.categories[0]);
  setActiveView(state.view, state.category);
  updateEmptyState(sorted.length > 0, state.notes.length > 0, state.view, state.search);
}

function openNoteModal(note = null) {
  formError.textContent = "";

  if (note) {
    modalTitle.textContent = "Edit note";
    noteId.value = note.id;
    noteTitle.value = note.title;
    noteContent.value = note.content;
    noteCategory.value = note.category;
    noteTags.value = (note.tags || []).join(", ");
    notePinned.checked = note.pinned;
    noteFavorite.checked = note.favorite;
  } else {
    modalTitle.textContent = "Create a note";
    noteForm.reset();
    noteId.value = "";
    renderCategoryOptions(state.categories, state.categories[0]);
  }

  updateCharacterCount();
  openModal(noteModal);
  noteTitle.focus();
}

function openModal(modal) {
  modal.classList.remove("hidden");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal(modal) {
  modal.classList.add("hidden");
  modal.setAttribute("aria-hidden", "true");
}

function updateCharacterCount() {
  document.getElementById("charCount").textContent = `${noteContent.value.length} / 2000`;
}

function validateNote() {
  const title = noteTitle.value.trim();
  const content = noteContent.value.trim();

  if (!title) {
    formError.textContent = "A note title is required.";
    noteTitle.focus();
    return false;
  }

  if (title.length < 3) {
    formError.textContent = "Title should contain at least 3 characters.";
    noteTitle.focus();
    return false;
  }

  if (!content) {
    formError.textContent = "Note content cannot be empty.";
    noteContent.focus();
    return false;
  }

  return true;
}

noteForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!validateNote()) return;

  const data = {
    title: noteTitle.value.trim(),
    content: noteContent.value.trim(),
    category: noteCategory.value,
    tags: normalizeTags(noteTags.value),
    pinned: notePinned.checked,
    favorite: noteFavorite.checked
  };

  if (noteId.value) {
    state.notes = state.notes.map((note) =>
      note.id === noteId.value ? updateNote(note, data) : note
    );
    showToast("Note updated successfully.");
  } else {
    state.notes.unshift(createNote(data));
    showToast("Note created successfully.");
  }

  saveNotes(state.notes);
  closeModal(noteModal);
  refresh();
});

document.getElementById("addNoteBtn").addEventListener("click", () => openNoteModal());
document.getElementById("emptyActionBtn").addEventListener("click", () => openNoteModal());

document.querySelectorAll("[data-close]").forEach((button) => {
  button.addEventListener("click", () => {
    const modal = document.getElementById(button.dataset.close);
    closeModal(modal);
  });
});

document.querySelectorAll(".modal").forEach((modal) => {
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal(modal);
  });
});

noteContent.addEventListener("input", updateCharacterCount);

noteSearch.addEventListener("input", () => {
  state.search = noteSearch.value.trim();
  refresh();
});

sortSelect.addEventListener("change", () => {
  state.sort = sortSelect.value;
  refresh();
});

document.querySelectorAll(".nav-item[data-view]").forEach((button) => {
  button.addEventListener("click", () => {
    state.view = button.dataset.view;
    state.category = "";
    refresh();
  });
});

document.getElementById("categoryList").addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;

  state.view = "category";
  state.category = button.dataset.category;
  refresh();
});

document.getElementById("notesContainer").addEventListener("click", (event) => {
  const actionButton = event.target.closest("[data-action]");
  if (!actionButton) return;

  const card = actionButton.closest("[data-id]");
  const id = card.dataset.id;
  const note = state.notes.find((item) => item.id === id);

  if (!note) return;

  const action = actionButton.dataset.action;

  if (action === "edit") {
    openNoteModal(note);
    return;
  }

  if (action === "pin") {
    note.pinned = !note.pinned;
    note.updatedAt = Date.now();
    saveNotes(state.notes);
    refresh();
    showToast(note.pinned ? "Note pinned." : "Note unpinned.");
    return;
  }

  if (action === "favorite") {
    note.favorite = !note.favorite;
    note.updatedAt = Date.now();
    saveNotes(state.notes);
    refresh();
    showToast(note.favorite ? "Added to favorites." : "Removed from favorites.");
    return;
  }

  if (action === "delete") {
    deleteNote(id);
  }
});

function deleteNote(id) {
  const note = state.notes.find((item) => item.id === id);
  if (!note) return;

  state.lastDeleted = note;
  state.notes = state.notes.filter((item) => item.id !== id);
  saveNotes(state.notes);
  refresh();

  showToast("Note deleted.", "Undo", () => {
    if (state.lastDeleted) {
      state.notes.unshift(state.lastDeleted);
      saveNotes(state.notes);
      refresh();
      state.lastDeleted = null;
    }
  });
}

document.getElementById("clearAllBtn").addEventListener("click", () => {
  if (!state.notes.length) {
    showToast("There are no notes to clear.");
    return;
  }

  if (!window.confirm("Delete all notes? This cannot be undone.")) return;

  state.notes = [];
  saveNotes(state.notes);
  refresh();
  showToast("All notes deleted.");
});

document.getElementById("themeBtn").addEventListener("click", () => {
  state.theme = state.theme === "dark" ? "light" : "dark";
  saveTheme(state.theme);
  applyTheme();
});

document.getElementById("editProfileBtn").addEventListener("click", () => {
  document.getElementById("profileInput").value = state.profile.name;
  openModal(profileModal);
  document.getElementById("profileInput").focus();
});

document.getElementById("saveProfileBtn").addEventListener("click", () => {
  const name = document.getElementById("profileInput").value.trim();

  if (!name) return;

  state.profile = { name };
  saveProfile(state.profile);
  renderProfile(state.profile);
  closeModal(profileModal);
  showToast("Profile updated.");
});

document.getElementById("addCategoryBtn").addEventListener("click", () => {
  document.getElementById("categoryInput").value = "";
  document.getElementById("categoryError").textContent = "";
  openModal(categoryModal);
  document.getElementById("categoryInput").focus();
});

document.getElementById("saveCategoryBtn").addEventListener("click", () => {
  const input = document.getElementById("categoryInput");
  const error = document.getElementById("categoryError");
  const category = input.value.trim();

  if (!category) {
    error.textContent = "Enter a category name.";
    return;
  }

  if (state.categories.some((item) => item.toLowerCase() === category.toLowerCase())) {
    error.textContent = "That category already exists.";
    return;
  }

  state.categories.push(category);
  saveCategories(state.categories);
  closeModal(categoryModal);
  refresh();
  showToast("Category added.");
});

document.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    noteSearch.focus();
  }

  if (event.key === "Escape") {
    [noteModal, profileModal, categoryModal].forEach((modal) => {
      if (!modal.classList.contains("hidden")) closeModal(modal);
    });
  }
});

applyTheme();
refresh();
