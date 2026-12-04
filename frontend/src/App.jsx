
import {
  Routes,
  Route,
  Link,
  Outlet,
} from "react-router-dom";

import Home from "./pages/Home.jsx";
import Posts from "./pages/Posts.jsx";
import About from "./Pages/About.jsx";

function Layout() {
  return (
    <div>
      <header>
        <h1>KaziConnect</h1>

        <nav>
          <Link to="/">Home</Link>{" | "}
          <Link to="/posts">Opportunities</Link>{" | "}
          <Link to="/about">About</Link>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>

      <footer>
        <p>© 2026 KaziConnect. All rights reserved.</p>
      </footer>
    </div>
  );
}

function NotFound() {
  return (
    <div>
      <h1>404 - Page Not Found</h1>
      <Link to="/">Return Home</Link>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="posts" element={<Posts />} />
        <Route path="about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
