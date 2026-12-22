import Header from "./components/Header";
import Footer from "./components/Footer";
import { useState } from "react";
import PostList from "./components/PostList";
import { initialPosts } from "./data/posts";

function App()
{
  const [posts] = useState(initialPosts);

  return (
    <>
      <Header/>
      <main className="container">
        <section>
          <h2>חיפוש וסינון</h2>
        </section>
        <section>
          <h2>פוסטים</h2>
          <PostList posts={posts} />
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
