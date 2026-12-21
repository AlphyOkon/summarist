
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Home from "./pages/Home.jsx";
import ForYou from "./pages/ForYou.jsx";
import Book from "./pages/Book.jsx";
import Player from "./pages/Player.jsx";
import ChoosePlan from "./pages/ChoosePlan.jsx";
import Settings from "./pages/Settings.jsx";
import Library from "./pages/Library.jsx";

import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Homepage */}
        <Route path="/" element={<Home />} />

        {/* Protected Pages */}
        <Route element={<ProtectedRoute />}>
          <Route path="/for-you" element={<ForYou />} />
          <Route path="/book/:id" element={<Book />} />
          <Route path="/player/:id" element={<Player />} />
          <Route path="/choose-plan" element={<ChoosePlan />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/library" element={<Library />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
