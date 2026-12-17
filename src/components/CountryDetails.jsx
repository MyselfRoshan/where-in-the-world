import React, { useContext, useEffect } from "react";
import Language from "./Language";
import BorderingCountry from "./BorderingCountry";
import { useLocation, useNavigate } from "react-router-dom";
import { searchTypeContext } from "../App";

function CountryDetails(props) {
  const setSearchType = useContext(searchTypeContext);
  const countryDetailObj = useLocation().state;
  const navigate = useNavigate();

  // For native name — pick the first entry (the mledoze dataset keys
  // the native-name map by language code).
  const nativeEntry = Object.values(countryDetailObj.name.native ?? {})[0];
  const nativeNameText = nativeEntry ? `${nativeEntry.official} (${nativeEntry.common})` : "—";
  // For currency — pick the first entry (the dataset keys by code, e.g. "AFN").
  const [, currencyEntry] = Object.entries(countryDetailObj.currencies ?? {})[0] ?? [];
  const currencyText = currencyEntry ? `${currencyEntry.name} ( ${currencyEntry.symbol} )` : "—";

  // For Languages
  const languageObj = countryDetailObj.languages;
  const languages = languageObj
    ? Object.values(languageObj).map((item, index) => (
        <Language key={index} number={index} name={item} />
      ))
    : [];
  // For bordering countries
  let borderingCountries;
  if (countryDetailObj.borders === undefined) {
  } else {
    // Converting bordering country codes to string separated by comma
    let countryCodes = "";
    countryDetailObj.borders.forEach((countryCode, index) =>
      !index ? (countryCodes += countryCode) : (countryCodes += `,${countryCode}`),
    );
    /* To remove Warning: Cannot update a component (`App`)
       while rendering a different component (`CountryDetails`).
       To locate the bad setState() call inside `CountryDetails` */
    useEffect(() => {
      setSearchType(`alpha?codes=${countryCodes}`);
    }, [countryCodes]);
    borderingCountries = props.borderingCountries.map((borderingCountry, index) => (
      <BorderingCountry key={index} {...borderingCountry} />
    ));
  }
  return (
    <article id={countryDetailObj.name.common} className="grid-container-details country-details">
      <div className="back-btn__wrapper">
        <button
          className="back-btn"
          onClick={() => {
            // To go back to the main Page
            setSearchType("all");
            navigate("/");
          }}
        >
          <span className="material-icons">keyboard_backspace</span> Back
        </button>
      </div>
      <img
        className="country-details__flag"
        src={countryDetailObj.flag}
        alt={`${countryDetailObj.name.common} flag`}
      />
      <div className="country-details__body">
        <h2>{countryDetailObj.name.common}</h2>
        <section>
          <ul className="equal-columns">
            <li>
              <h3 className="country-details__body-heading">Native Name:</h3>
              <span className="country-details__body-info">{nativeNameText}</span>
            </li>
            <li>
              <h3 className="country-details__body-heading">Region:</h3>
              <span className="country-details__body-info">{countryDetailObj.region}</span>
            </li>
            <li>
              <h3 className="country-details__body-heading">Sub Region:</h3>
              <span className="country-details__body-info">{countryDetailObj.subRegion}</span>
            </li>
            <li>
              <h3 className="country-details__body-heading">Capital: </h3>
              <span className="country-details__body-info">{countryDetailObj.capital || "—"}</span>
            </li>
          </ul>
          <ul className="equal-columns">
            <li>
              <h3 className="country-details__body-heading">Top Level Doamin:</h3>
              <span className="country-details__body-info">{countryDetailObj.topLevelDomain}</span>
            </li>
            <li>
              <h3 className="country-details__body-heading">Currencies:</h3>
              <span className="country-details__body-info">{currencyText}</span>
            </li>
            <li>
              <h3 className="country-details__body-heading">Languages:</h3> {languages}
            </li>
          </ul>
        </section>
        <div className="bordering-countries">
          <h3 className="country-details__body-heading">Border Countries:</h3>
          {borderingCountries}
        </div>
      </div>
    </article>
  );
}
export default CountryDetails;
