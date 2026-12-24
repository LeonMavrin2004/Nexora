
// filterPosts: returns the posts that match the search text and the category
export function filterPosts(posts, searchText, category) {
  const text = searchText.trim().toLowerCase();

  return posts.filter(post => post.title.toLowerCase().includes(text) &&
                      (category === "all" || post.category === category)
  );
}