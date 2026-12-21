
import SideBar from "../components/SideBar/SideBar.jsx";
import SearchBar from "../components/SearchBar/SearchBar.jsx";

function Library() {
  return (
    <div className="dashboard">
      <SideBar />

      <main className="dashboard__main">
        <div className="dashboard__topbar">
          <div className="dashboard__header">
            <h1>My Library</h1>
            <p>Keep track of your saved and finished books.</p>
          </div>

          <SearchBar />
        </div>

        <section className="dashboard__content">
          <h2>Your Books</h2>
          <p>Your saved books will appear here.</p>
        </section>
      </main>
    </div>
  );
}

export default Library;

