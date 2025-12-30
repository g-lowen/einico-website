import { Link } from "react-router-dom";

export const Header = () => {
  return (
    <header>
      <nav>
        <h1>Einico AB</h1>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/about">About</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};
