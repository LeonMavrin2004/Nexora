export function sortPosts(posts) {
  return [...posts].sort((a, b) => a.readMinutes - b.readMinutes);
}