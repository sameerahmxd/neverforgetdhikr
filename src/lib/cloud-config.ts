// Only public browser credentials belong here. Vercel supplies these at build time.
export const projectUrl = import.meta.env.VITE_SUPABASE_URL as string;
export const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string;
export const configured =
  /^https:\/\/[a-z0-9]+\.supabase\.co$/.test(projectUrl) &&
  /^sb_publishable_[\w-]+$/.test(publishableKey);
export const authKey = "neverforgetdhikr-auth-v1";
