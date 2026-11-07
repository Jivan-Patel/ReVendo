import { create } from "apisauce";
import Constants from "expo-constants";
import authStorage from "../utils/authStorage";

const CURRENT_LOCAL_IP = "10.43.80.97";
const PRODUCTION_SERVER_URL = "https://revendo-hbx9.onrender.com";
// const PRODUCTION_SERVER_URL = "https://10.43.80.97:9000";
const PRODUCTION_API_URL = `${PRODUCTION_SERVER_URL}/api`;

export const getBaseUrl = () => {
  // Use current network IP detected via Expo hostUri during development
  const host = Constants.expoConfig?.hostUri?.split(":")[0] || CURRENT_LOCAL_IP;

  if (__DEV__) {
    return `http://${host}:9000/api`;
  }

  // Use Render only in production standalone builds
  return PRODUCTION_API_URL;
};

export const resolveImageUrl = (url) => {
  if (!url) return null;

  // Cloudinary and external HTTPS image URLs are returned directly
  if (url.includes("cloudinary.com") || (!url.includes(":9000") && url.startsWith("https://"))) {
    return url;
  }

  const host = Constants.expoConfig?.hostUri?.split(":")[0] || CURRENT_LOCAL_IP;

  // Dynamically map any :9000 backend image URL (localhost, 127.0.0.1, or past IPs) to the active host IP
  if (url.includes(":9000")) {
    return url.replace(/http:\/\/[^/]+:9000/, `http://${host}:9000`);
  }

  return url;
};

const apiClient = create({
  baseURL: getBaseUrl(),
  timeout: 15000,
});

apiClient.addAsyncRequestTransform(async (request) => {
  const authToken = await authStorage.getToken();
  if (!authToken) return;
  request.headers["x-auth-token"] = authToken;
});

export default apiClient;
