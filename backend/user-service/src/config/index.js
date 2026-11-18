import "dotenv/config";

const config = {
  port: Number(process.env.PORT) || 4002,

  nodeEnv: process.env.NODE_ENV || "development",

  databaseUrl: process.env.DATABASE_URL,

  jwtAccessSecret: process.env.JWT_ACCESS_SECRET,
};

// Validate required env variables
if (!config.databaseUrl) {
  throw new Error("DATABASE_URL is missing from environment variables!");
}

if (!config.jwtAccessSecret) {
  throw new Error("JWT_ACCESS_SECRET is missing from environment variables!");
}

export default config;
