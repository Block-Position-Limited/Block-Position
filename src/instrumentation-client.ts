import { initBotId } from "botid/client/core";
import { botProtectedRoutes } from "@/lib/bot-protection";

// Attaches an invisible proof-of-browser token to protected requests.
try {
  initBotId({ protect: botProtectedRoutes });
} catch (err) {
  console.error("Bot protection could not start", err);
}
