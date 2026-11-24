import { Link } from "react-router-dom";
import { useState } from "react";
import allCountries from "../../data.json";
import "./App.css";

// NEEDS WORK
const SearchBar = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const prefix = searchTerm.trim().toLowerCase();

  const filteredData = allCountries.filter((country) =>
    country.name.toLowerCase().startsWith(prefix),
  );

  return (
    <div>
      <input
        className="px-4 py-3 w-full lg:w-100 shadow-md shadow-grey-90 rounded-md mt-6 mb-4 dark:bg-blue-900 dark:text-white"
        type="search"
        placeholder="🔍︎      Search for a country..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      {searchTerm.trim() !== "" && (
        <ul className="absolute bg-white rounded-md shadow-md shadow-grey-90 w-full lg:w-100 max-h-60 overflow-y-auto dark:bg-blue-900 dark:text-white">
          {filteredData.map((item) => (
            <li key={item.alpha3Code}>
              <Link
                className="block px-4 py-3 hover:bg-grey-400 dark:hover:bg-blue-950"
                to={`/country/${item.alpha3Code}`}
              >
                {item.name
                  .toLowerCase()
                  .startsWith(searchTerm.trim().toLowerCase()) ? (
                  <span className="font-bold">{item.name}</span>
                ) : (
                  <span>{item.name}</span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SearchBar;
