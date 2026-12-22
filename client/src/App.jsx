import Header from "./components/Header";
import Footer from "./components/Footer";
import { useState } from "react";
import PostList from "./components/PostList";
import { initialPosts } from "./data/posts";
import { sortPosts } from "./utils/sortPosts";

// App: the main component that stores the posts and builds the page
function App()
{
  const [posts] = useState(initialPosts);
  const sortedPosts = sortPosts(posts);

  return (
    <>
      <Header/>
      <main className="container">
        <section>
          <h2>חיפוש וסינון</h2>
        </section>
        <section>
          <h2>פוסטים</h2>
          <PostList posts={sortedPosts} />
        </section>
        <section>
          <h2>פוסט חדש</h2>
        </section>
      </main>
      <Footer />
    </>
  )
}

export default App
