function generateId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function normalizeTags(rawTags) {
  return rawTags
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean)
    .filter((tag, index, array) => array.indexOf(tag) === index);
}

function createNote({ title, content, category, tags, pinned, favorite }) {
  const timestamp = Date.now();

  return {
    id: generateId(),
    title,
    content,
    category,
    tags,
    pinned,
    favorite,
    createdAt: timestamp,
    updatedAt: timestamp
  };
}

function updateNote(existingNote, data) {
  return {
    ...existingNote,
    ...data,
    updatedAt: Date.now()
  };
}

function matchesSearch(note, query) {
  if (!query) return true;

  const searchableText = [
    note.title,
    note.content,
    note.category,
    ...(note.tags || [])
  ].join(" ").toLowerCase();

  return searchableText.includes(query.toLowerCase());
}

function sortNotes(notes, sortType) {
  const copy = [...notes];

  switch (sortType) {
    case "created-desc":
      return copy.sort((a, b) => b.createdAt - a.createdAt);
    case "created-asc":
      return copy.sort((a, b) => a.createdAt - b.createdAt);
    case "title-asc":
      return copy.sort((a, b) => a.title.localeCompare(b.title));
    case "updated-desc":
    default:
      return copy.sort((a, b) => b.updatedAt - a.updatedAt);
  }
}

function filterNotes(notes, view, category) {
  return notes.filter((note) => {
    if (view === "pinned") return note.pinned;
    if (view === "favorites") return note.favorite;
    if (view === "category") return note.category === category;
    return true;
  });
}

function getStats(notes, categories) {
  return {
    total: notes.length,
    pinned: notes.filter((note) => note.pinned).length,
    favorites: notes.filter((note) => note.favorite).length,
    categories: categories.length
  };
}
