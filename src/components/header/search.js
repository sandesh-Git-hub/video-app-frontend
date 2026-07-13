import "../../styles/header.scss";
import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

export default function Search() {
  const [showSearch, setShowSearch] = useState(false);
  const [searchContent, setSearchContent] = useState("");
  const searchInputRef = useRef();
  const navigate = useNavigate();

  const onSearchIconClick = () => {
    if (!showSearch) {
      searchInputRef.current.focus();
      setShowSearch(true);
    }
  };

  const onSearchInputChange = (e) => {
    setSearchContent(e.currentTarget.value.trim());
  };

  const onSearchClose = () => {
    setSearchContent("");
    setShowSearch(false);
  };

  const searchMovie = (e) => {
    if (e.key === "Enter" && e.currentTarget.value.trim() !== "") {
      navigate("/search-movies", {
        state: { searchString: e.currentTarget.value.trim() },
      });
    }
  };

  return (
    <div
      className={`search-container flex-container ${showSearch ? "expanded" : ""}`}
    >
      <button
        className={`icon-button search-icon ${!showSearch ? "position-right" : ""}`}
        onClick={onSearchIconClick}
      >
        <i className="fa fa-search" aria-hidden="true"></i>
      </button>
      <input
        type="text"
        className="search-input"
        onChange={onSearchInputChange}
        onBlur={onSearchClose}
        placeholder="Search..."
        onKeyDown={searchMovie}
        value={searchContent}
        ref={searchInputRef}
      />
      <button
        className={`icon-button close-icon ${searchContent.length === 0 ? "hidden" : ""}`}
        onClick={onSearchClose}
      >
        <i className="fa fa-times" aria-hidden="true"></i>
      </button>
    </div>
  );
}
