// Placeholder configuration: fill with the numeric Discord user ID when available.
export const DISCORD_USER_ID = "";

export const DISCORD_PROFILE_URL = DISCORD_USER_ID.trim()
  ? `https://discord.com/users/${DISCORD_USER_ID}`
  : "https://discord.com/";
