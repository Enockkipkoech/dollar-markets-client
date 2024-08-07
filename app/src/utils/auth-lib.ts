import Cookie from "js-cookie";
/**
 * Secret key for encryption
 */
const TOKEN_SECRET_NAME = "token";
const expires = new Date(Date.now() + 3600 * 1000);

export async function setCookie(sessionToken: string) {
  // Create the session
  // Save the session in a cookie
  Cookie.set(TOKEN_SECRET_NAME, sessionToken, { expires, httpOnly: true });
}

/**
 * Delete the cookie
 */
export async function deleteCookie() {
  Cookie.set(TOKEN_SECRET_NAME, "", { expires: new Date(0) });
}

/**
 * Get the session
 * @returns
 */
export function getSession() {
  let token = "";
  if (typeof window !== "undefined") {
    token = localStorage.getItem(TOKEN_SECRET_NAME) || "";
  } else {
    token = Cookie.get(TOKEN_SECRET_NAME) || "";
  }
  return token;
}
