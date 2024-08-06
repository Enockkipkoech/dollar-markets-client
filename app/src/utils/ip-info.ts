import axios from "axios";

export interface IpInfo {
  ip: string;
  city: string;
  region: string;
  country: string;
  loc: string;
  org: string;
  timezone: string;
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
