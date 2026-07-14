const env = {
    PORT: process.env.PORT || 5000,

    JWT_SECRET: process.env.JWT_SECRET,

    DATABASE_URL: process.env.DATABASE_URL,

    APP_URL: process.env.APP_URL,

    NODE_ENV: process.env.NODE_ENV,
};

export default env;