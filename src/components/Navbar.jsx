import { useContext } from "react";
import { Link } from "react-router-dom";
import { searchTypeContext } from "../App";

function Navbar({ theme, toggleTheme }) {
  const setSearchType = useContext(searchTypeContext);

  return (
    <header>
      <div className="grid-container">
        <nav className="nav-bar">
          <Link to="/" className="logo" onClick={() => setSearchType("all")}>
            Where in the world?
          </Link>

          <button className={`theme-toggle`} onClick={toggleTheme}>
            <span className="material-icons">{theme}_mode</span>
            <span>{`${theme} Mode`}</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
export default Navbar;
