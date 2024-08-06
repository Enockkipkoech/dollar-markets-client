import axios from "axios";
import { COUNTRIES_DATA } from "./countries";

export interface IpInfo {
  ip: string;
  city: string;
  region: string;
  country: string;
  loc: string;
  org: string;
  timezone: string;
}

export interface Country {
  code: string;
  name: string;
  country: string;
  country_code: string;
  url: string;
}

export interface CountryInfo {
  country?: {
    code: string;
    name: string;
    country: string;
    country_code: string;
    url: string;
  };
  info: IpInfo;
}
/**
 * Get the current user's IP information
 * @returns @Promise<IpInfo|null> IP information
 */
export const getUserCurrentIpInfo = async (): Promise<IpInfo | null> => {
  try {
    const response = await axios.get("https://api.ipify.org?format=json");
    console.log("IP Response: ", response.data.ip);
    const result = await axios.get(
      `https://ipinfo.io/${response.data.ip}?token=24e70a7946ed76`
    );
    console.log("IP Info: ", result.data);
    return null;
  } catch (error) {
    return null;
  }
};

export const getCountryCountryCode = async (): Promise<CountryInfo> => {
  let info = await getUserCurrentIpInfo();
  if (info === null) {
    info = {
      ip: "105.161.219.231",
      city: "Nairobi",
      region: "Nairobi County",
      country: "KE",
      loc: "-1.2833,36.8167",
      org: "AS33771 Safaricom Limited",
      timezone: "Africa/Nairobi",
    };
  }
  const country = (COUNTRIES_DATA as Array<Country>).find(
    (country) => country.country_code === info.country
  );
  return {
    country: country ? country : undefined,
    info: info,
  };
};
