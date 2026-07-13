import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./components/mainLayout";
import PrivateRoute from "./components/privateRoute";
import AppErrorBoundary from "./components/errorBoundary";
import Home from "./pages/home";
import About from "./pages/about";
import MovieDetails from "./pages/movieDetails";
import Pricing from "./pages/pricing";
import SearchResult from "./pages/searchResult";
import PlayerPage from "./pages/player/shakaPlayer";
import Login from "./pages/login";
import Logout from "./pages/logout";
import ErrorPage from "./pages/error";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <AppErrorBoundary>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/error" element={<ErrorPage />} />
          <Route element={<PrivateRoute />}>
            <Route path="/logout" element={<Logout />} />
            <Route path="/player" element={<PlayerPage />} />
            <Route element={<MainLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/movie-details" element={<MovieDetails />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/search-movies" element={<SearchResult />} />
            </Route>
          </Route>
        </Routes>
        </AppErrorBoundary>
      </BrowserRouter>
    </div>
  );
}

export default App;
