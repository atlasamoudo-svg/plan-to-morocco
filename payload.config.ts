import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import sharp from "sharp";
import { buildConfig } from "payload";

export default buildConfig({
  admin: {
    user: "users",
  },

  collections: [
    {
      slug: "users",
      auth: true,
      fields: [],
    },
  ],

  editor: lexicalEditor(),

  secret: process.env.PAYLOAD_SECRET || "",

  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL_NEW || "",
    },
  }),

  sharp,
});
