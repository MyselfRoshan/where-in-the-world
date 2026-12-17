import { flagUrl } from "./flags";

// Builds the plain-data object passed through router state to CountryDetails.
// Shape differences from the old restcountries.com API:
// - capital / tld are arrays in the mledoze dataset, joined into display strings
// - flag is the local SVG URL (no flags.svg/flags.png URL object)
// - the dataset has no population field (removed from the UI)
export function toCountryDetails(country) {
  return {
    ...country,
    flag: flagUrl(country.cca3),
    capital: (country.capital ?? []).join(", "),
    topLevelDomain: (country.tld ?? []).join(" "),
    subRegion: country.subregion,
  };
}
