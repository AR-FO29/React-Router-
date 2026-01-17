import { Link } from "react-router-dom";

const Categories = () => {
  return (
    <div className="categories">
      <h1>Choose category</h1>
      <Link to="/joke/Programming">Programming</Link>
      <Link to="/joke/Dark">Dark</Link>
      <Link to="/joke/Spooky">Spooky</Link>
    </div>
  );
};

export default Categories;
