import axios from "axios";
import { COUNTRIES_DATA } from "./countries";

interface PaymentPhone {
  number: string;
  isActive: boolean;
  name: string;
}

interface PaymentPaybill {
  number: string;
  name?: string;
  accountNumber: string;
  isActive: boolean;
}

interface Payment {
  phone: PaymentPhone;
  paybil: PaymentPaybill;
}

export interface PaymentCountry {
  name: string;
  image: string;
  code: string;
  currency: string;
  CountryCode: string;
  payment: Payment;
}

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
    return result.data;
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

export const countriesData: PaymentCountry[] = [
  {
    name: "Kenya",
    image: "/kenya.png",
    code: "KE",
    CountryCode: "+254",
    currency: "KES",
    payment: {
      phone: {
        number: "+254700575919",
        isActive: true,
        name: "Omambia Dauglous",
      },
      paybil: {
        number: "542542",
        accountNumber: "254400",
        name: "NGENI IO LTD",
        isActive: true,
      },
    },
  },
  {
    name: "Rwanda",
    image: "/rwanda.png",
    code: "RW",
    CountryCode: "+250",
    currency: "RWF",
    payment: {
      phone: {
        number: "+250798689897",
        isActive: true,
        name: "Taylor",
      },
      paybil: {
        number: "123456",
        accountNumber: "#Your Name",
        isActive: false,
      },
    },
  },
  {
    name: "Uganda",
    image: "/uganda.png",
    code: "UG",
    CountryCode: "+256",
    currency: "UGX",
    payment: {
      phone: {
        number: "+256755015397",
        isActive: true,
        name: "Loyce Ayabere",
      },
      paybil: {
        number: "123456",
        accountNumber: "#Your Name",
        isActive: false,
      },
    },
  },
];
