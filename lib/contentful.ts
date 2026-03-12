import { createClient } from "contentful";

if (!process.env.CONTENTFUL_SPACE_ID) {
  throw new Error("Missing env var: CONTENTFUL_SPACE_ID");
}
if (!process.env.CONTENTFUL_ACCESS_TOKEN) {
  throw new Error("Missing env var: CONTENTFUL_ACCESS_TOKEN");
}

export const contentfulClient = createClient({
  space: process.env.CONTENTFUL_SPACE_ID,
  accessToken: process.env.CONTENTFUL_ACCESS_TOKEN,
});
