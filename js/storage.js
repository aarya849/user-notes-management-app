const STORAGE_KEYS = {
  notes: "notespace_notes_v1",
  categories: "notespace_categories_v1",
  profile: "notespace_profile_v1",
  theme: "notespace_theme_v1"
};

const DEFAULT_CATEGORIES = ["Personal", "College", "Projects", "Ideas"];

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : JSON.parse(value);
  } catch (error) {
    console.error(`Storage read failed for ${key}:`, error);
    return fallback;
  }
}

function writeStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function getNotes() {
  return readStorage(STORAGE_KEYS.notes, []);
}

function saveNotes(notes) {
  writeStorage(STORAGE_KEYS.notes, notes);
}

function getCategories() {
  return readStorage(STORAGE_KEYS.categories, DEFAULT_CATEGORIES);
}

function saveCategories(categories) {
  writeStorage(STORAGE_KEYS.categories, categories);
}

function getProfile() {
  return readStorage(STORAGE_KEYS.profile, { name: "Aarya" });
}

function saveProfile(profile) {
  writeStorage(STORAGE_KEYS.profile, profile);
}

function getTheme() {
  return localStorage.getItem(STORAGE_KEYS.theme) || "light";
}

function saveTheme(theme) {
  localStorage.setItem(STORAGE_KEYS.theme, theme);
}
