
import SideBar from "../components/SideBar/SideBar.jsx";
import SearchBar from "../components/SearchBar/SearchBar.jsx";

function Settings() {
  return (
    <div className="dashboard">
      <SideBar />

      <main className="dashboard__main">
        <div className="dashboard__topbar">
          <div className="dashboard__header">
            <h1>Settings</h1>
            <p>Manage your account and subscription.</p>
          </div>

          <SearchBar />
        </div>

        <section className="dashboard__content">
          <h2>Account Settings</h2>
          <p>Your account settings will appear here.</p>
        </section>
      </main>
    </div>
  );
}

export default Settings;
