
// sortPosts: returns a new array sorted by title or by reading time
export function sortPosts(posts, sortBy) {
  if (sortBy === "title") {
    return [...posts].sort((a, b) => a.title.localeCompare(b.title, "he"));
  }

  return [...posts].sort((a, b) => a.readMinutes - b.readMinutes);
}