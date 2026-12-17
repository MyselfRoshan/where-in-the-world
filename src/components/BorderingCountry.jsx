import React from "react";
import { Link } from "react-router-dom";
import { toCountryDetails } from "../data/format";

function BorderingCountry(props) {
  const countryDetailsObj = toCountryDetails(props);

  return (
    <Link to="/CountryDetails" state={countryDetailsObj} className="bordering-country">
      {props.name.common}
    </Link>
  );
}
export default BorderingCountry;
