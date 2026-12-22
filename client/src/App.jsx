import Header from "./components/Header";
import Footer from "./components/Footer";

function App()
{
  return (
    <>
      <Header/>
      <main className="container">
        <section>
          <h2>חיפוש וסינון</h2>
        </section>
        <section>
          <h2>פוסטים</h2>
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
