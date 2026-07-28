import { getCookiesData } from "./handleCookies";

export const fetchRequest = async (url, method, body) => {
  try {
    const { token } = getCookiesData();
    const headers = {
      "Content-Type": "application/json",
    };
    if (token) {
      headers.Authorization = "Bearer " + token;
    }
    const params = {
      method,
      headers,
    };
    if (body) {
      params.body = JSON.stringify(body);
    }
    const baseUrl = process.env.REACT_APP_API_URL;
    if (!baseUrl) {
      console.error("REACT_APP_API_URL is not configured");
      return { error: true, message: "API URL is not configured" };
    }
    const res = await fetch(baseUrl + url, params);
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return {
        error: true,
        message:
          data.message ||
          (Array.isArray(data.message) ? data.message.join(", ") : null) ||
          `Request failed (${res.status})`,
        ...data,
      };
    }
    return data;
  } catch (error) {
    console.error(error);
    return { error: true, message: "Network error. Please try again." };
  }
};
