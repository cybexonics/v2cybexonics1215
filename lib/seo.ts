const configuredSite = new URL(process.env.SITE_URL || "https://www.cybexonics.com")
if (!["cybexonics.com", "www.cybexonics.com"].includes(configuredSite.hostname)) {
  throw new Error("SITE_URL must use the Cybexonics domain")
}

export const SITE_URL = "https://" + configuredSite.hostname.replace(/^(www\.)?/, "www.")
