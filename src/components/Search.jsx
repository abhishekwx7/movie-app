import React from "react";
import searchImg from "../assets/search-svg.svg";

const Search = ({ search, setSearch }) => {
  return (
    <div className="search">
      <div>
        <img src={searchImg} alt="search" />
        <input
          type="text"
          placeholder="Search through thousands of movies"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
    </div>
  );
};

export default Search;
