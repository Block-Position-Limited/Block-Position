/**
 * Vercel BotID: routes that need an invisible browser check.
 *
 * Shared by the client (src/instrumentation-client.ts) and the server
 * (checkBotId in the route). Both sides must agree on the path and the check
 * level, otherwise every visitor is treated as a bot.
 */
export const BOT_CHECK_LEVEL = "basic" as const;

export const botProtectedRoutes = [
  { path: "/api/enquiry", method: "POST", advancedOptions: { checkLevel: BOT_CHECK_LEVEL } },
];
