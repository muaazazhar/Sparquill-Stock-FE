import { message as toast } from "antd";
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
      // The API refuses every write from a read-only demo login; tell the user wherever it happens.
      if (res.status === 403 && typeof data.message === "string" && data.message.includes("demo account")) {
        toast.error({ content: data.message, key: "demo-read-only", duration: 5 });
      }
      return {
        error: true,
        message:
          (Array.isArray(data.message) ? data.message.join(", ") : data.message) ||
          "Something went wrong. Please try again.",
        ...data,
      };
    }
    return data;
  } catch (error) {
    console.error(error);
    return { error: true, message: "Network error. Please try again." };
  }
};
