import PostCard from "./PostCard";
import styles from "./PostList.module.css";

// PostList: shows a card for every post, or a message if there are no posts
function PostList({ posts }) {
  if (posts.length === 0) {
    return <p>לא נמצאו פוסטים</p>;
  }
  
  return (
    <div className={styles.list}>
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}

export default PostList;