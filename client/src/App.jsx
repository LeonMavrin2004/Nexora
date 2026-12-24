import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Filters from "./components/Filters";
import ResultsCount from "./components/ResultsCount";
import PostList from "./components/PostList";
import { initialPosts } from "./data/posts";
import { filterPosts } from "./utils/filterPosts";
import { sortPosts } from "./utils/sortPosts";

// App: the main component that stores the state and builds the page
function App() {
  const [posts] = useState(initialPosts);
  const [searchText, setSearchText] = useState("");
  const [category, setCategory] = useState("all");
  const [sortBy, setSortBy] = useState("readMinutes");

  const filteredPosts = filterPosts(posts, searchText, category);
  const visiblePosts = sortPosts(filteredPosts, sortBy);

  return (
    <>
      <Header />
      <main className="container">
        <section>
          <h2>חיפוש וסינון</h2>
          <Filters
            searchText={searchText}
            onSearchChange={setSearchText}
            category={category}
            onCategoryChange={setCategory}
            sortBy={sortBy}
            onSortChange={setSortBy}
          />
        </section>
        <section>
          <h2>פוסטים</h2>
          <ResultsCount shown={visiblePosts.length} total={posts.length} />
          <PostList posts={visiblePosts} />
        </section>
        <section>
          <h2>פוסט חדש</h2>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default App;