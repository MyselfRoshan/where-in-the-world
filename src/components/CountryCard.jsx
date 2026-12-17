import React from "react";
import { Link } from "react-router-dom";
import { flagUrl } from "../data/flags";
import { toCountryDetails } from "../data/format";

function CountryCard(props) {
  const countryDetailsObj = toCountryDetails(props);
  return (
    <article className="country-card" id={props.name.common}>
      <Link to="/CountryDetails" state={countryDetailsObj}>
        <img className="country-flag" src={flagUrl(props.cca3)} alt={`${props.name.common} flag`} />
      </Link>
      <div className="country-card-body">
        <Link className="country-name" to="/CountryDetails" state={countryDetailsObj}>
          <h2>{props.name.common}</h2>
        </Link>
        <div>
          <p className="country-region">
            Region: <span>{props.region}</span>
          </p>
          <p className="country-capital">
            Capital: <span>{(props.capital ?? []).join(", ") || "—"}</span>
          </p>
        </div>
      </div>
    </article>
  );
}
export default CountryCard;
