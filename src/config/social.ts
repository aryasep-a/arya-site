const configuredDiscordUserId = import.meta.env.DISCORD_USER_ID;

export const DISCORD_USER_ID =
  typeof configuredDiscordUserId === "string" ? configuredDiscordUserId.trim() : "";

export const DISCORD_PROFILE_URL = DISCORD_USER_ID
  ? `https://discord.com/users/${DISCORD_USER_ID}`
  : "https://discord.com/";
