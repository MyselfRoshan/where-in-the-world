import React, { createContext, useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import SearchFilter from "./components/SearchFilter";
import CountryCard from "./components/CountryCard";
import "./assets/scss/main.scss";
import { Routes, Route, useLocation } from "react-router-dom";
import CountryDetails from "./components/CountryDetails";
import countries from "./data/countries.json";
export const searchTypeContext = createContext();

function filterCountries(searchType) {
  if (searchType === "all") return countries;
  if (searchType.startsWith("name/")) {
    const query = searchType.slice("name/".length).trim().toLowerCase();
    if (!query) return [];
    return countries.filter(
      (country) =>
        country.name.common.toLowerCase().includes(query) ||
        country.name.official.toLowerCase().includes(query),
    );
  }
  if (searchType.startsWith("region/")) {
    const region = searchType.slice("region/".length);
    return countries.filter((country) => country.region === region);
  }
  if (searchType.startsWith("alpha?codes=")) {
    const codes = searchType.slice("alpha?codes=".length).split(",").filter(Boolean);
    return countries.filter((country) => codes.includes(country.cca3));
  }
  return [];
}

function App() {
  const [countriesInfo, SetCountriesInfo] = useState([]);
  // Add searchType to all countries when calling the local dataset
  const [searchType, setSearchType] = useState("all");
  // Add result not found when input is wrong
  const [status, setStatus] = useState("OK");
  const [borderingCountries, setBorderingCountries] = useState([]);

  useEffect(() => {
    // Function launches after 0.1 seconds (100 ms) of the last keystroke
    // On first render you don't want to launch anything
    // Thus, you check if the user typed a query at first
    let apiCallTimer = setTimeout(() => {
      if (!searchType) return;
      const filtered = filterCountries(searchType);
      if (searchType.startsWith("alpha?codes=")) {
        setBorderingCountries(filtered);
      } else {
        setBorderingCountries([]);
        SetCountriesInfo(filtered);
      }
      setStatus(filtered.length > 0 || searchType === "all" ? "OK" : "Not Found");
    }, 100);
    // If useEffect() relaunches, you clear the function
    // That means, the previous function won't launch
    // Thus, won't send a request to the API
    return () => clearTimeout(apiCallTimer);
  }, [searchType]);

  const Countries = countriesInfo.map((countryInfo, index) => {
    return <CountryCard key={index} {...countryInfo} />;
  });
  // Theme Setup
  // Note: ()=> lazily initialize the state.
  const [theme, setTheme] = useState(
    () =>
      JSON.parse(localStorage.getItem("theme")) || {
        name: "Light",
        icon: "light_mode",
      },
  );
  useEffect(() => {
    localStorage.setItem("theme", JSON.stringify(theme));
  }, [theme]);
  return (
    <>
      <searchTypeContext.Provider value={setSearchType}>
        <div className={`container ${theme.name}`}>
          <Navbar theme={theme} setTheme={setTheme} />
          <main className="grid-container">
            <Routes>
              <Route
                path="/"
                element={
                  <>
                    <SearchFilter setSearchType={setSearchType} />
                    <div className="grid-container-card">
                      {
                        // If status is 'OK' shows all the country else show status message
                        status === "OK" ? Countries : <span className="stat">"{status}"</span>
                      }
                    </div>
                  </>
                }
              ></Route>
              <Route
                path="/CountryDetails"
                element={
                  <CountryDetails key={useLocation.key} borderingCountries={borderingCountries} />
                }
              ></Route>
            </Routes>
          </main>
        </div>
      </searchTypeContext.Provider>
    </>
  );
}

export default App;
