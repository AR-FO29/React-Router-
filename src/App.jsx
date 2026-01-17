import { Routes, Route, Link, useNavigate } from "react-router-dom";
import Home from "./Home";
import Categories from "./Categories";
import { useState } from "react";
import "./App.css";

const categories = ["Programming", "Dark", "Spooky"];

const App = () => {
  const navigate = useNavigate();
  const [category, setCategory] = useState(
    categories[Math.floor(Math.random() * categories.length)]
  );

  const resetJokes = () => {
    const newCategory =
      categories[Math.floor(Math.random() * categories.length)];
    setCategory(newCategory);
    navigate(`/joke/${newCategory}`);
  };

  return (
    <>
      <nav className="navbar">
        <Link to={`/joke/${category}`}>😂 Joke</Link>
        <Link to="/categories">📂 Categories</Link>
        <button className="reset-button" onClick={resetJokes}>
          Reset 🔄
        </button>
      </nav>

      <Routes>
        <Route path="/" element={<Home category={category} />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/joke/:category" element={<Home />} />
      </Routes>
    </>
  );
};

export default App;
