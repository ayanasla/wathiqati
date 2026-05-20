const Joi = require('joi');

const envSchema = Joi.object({
  NODE_ENV: Joi.string().valid('development', 'production', 'test').default('development'),
  PORT: Joi.number().port().default(5001),
  JWT_SECRET: Joi.string().min(20).required(),
  JWT_EXPIRE: Joi.string().default('7d'),
  JWT_REFRESH_SECRET: Joi.string().min(20).required(),
  JWT_REFRESH_EXPIRE: Joi.string().default('7d'),
  DB_DIALECT: Joi.string().valid('mysql', 'postgres', 'sqlite', 'mssql').default('mysql'),
  DB_NAME: Joi.string().default('wathiqati_db'),
  DB_USER: Joi.string().default('root'),
  DB_PASSWORD: Joi.string().allow('').default(''),
  DB_HOST: Joi.string().default('localhost'),
  DB_PORT: Joi.number().integer().default(3306),
  DB_STORAGE: Joi.string().default('./database.sqlite'),
  DB_SSL: Joi.boolean().truthy('true').falsy('false').default(false),
  DB_FORCE_SYNC: Joi.boolean().truthy('true').falsy('false').default(false),
  CORS_ORIGIN: Joi.string().allow('').default(''),
}).unknown(true);

const { error, value: envVars } = envSchema.validate(process.env, {
  abortEarly: false,
  allowUnknown: true,
  convert: true,
});

if (error) {
  const message = error.details.map((detail) => detail.message).join(', ');
  throw new Error(`Environment validation error: ${message}`);
}

module.exports = envVars;
