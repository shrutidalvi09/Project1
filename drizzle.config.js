/** @type { import("drizzle-kit").Config } */
export default {
    schema: "./utils/schema.js",
    dialect: 'postgresql',
    dbCredentials: {
        url: 'postgresql://neondb_owner:w2cpoqMPzQ4k@ep-sweet-moon-a5x8n4pk.us-east-2.aws.neon.tech/neondb?sslmode=require',
    }
};