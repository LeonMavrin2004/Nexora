import styles from "./PostCard.module.css";

// PostCard: shows the details of one post
function PostCard({ post }) {
  return (
    <article className={styles.card}>
      <h3>{post.title}</h3>
      <p>{post.content}</p>
      <p className={styles.details}>
        {post.username} | {post.category} | {post.readMinutes} דק' קריאה
      </p>
    </article>
  );
}

export default PostCard;