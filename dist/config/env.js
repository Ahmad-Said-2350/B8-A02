import "dotenv/config";
const requiredVars = ["DATABASE_URL", "JWT_SECRET", "JWT_EXPIRES_IN"];
for (const name of requiredVars) {
    if (!process.env[name]) {
        throw new Error(`Missing environment variable: ${name}`);
    }
}
export const env = {
    port: Number(process.env.PORT) || 5000,
    databaseUrl: process.env.DATABASE_URL,
    jwtSecret: process.env.JWT_SECRET,
    jwtExpiresIn: process.env.JWT_EXPIRES_IN,
};
//# sourceMappingURL=env.js.map