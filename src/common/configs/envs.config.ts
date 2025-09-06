import { Logger } from '@nestjs/common';
import 'dotenv/config';
import { get } from 'env-var';
import { NODE_ENVS } from '../utils/constants.util';

const logger = new Logger('Config');

export const envs = (() => {
  try {
    const NODE_ENV = get('NODE_ENV')
      .default(NODE_ENVS.prod)
      .asEnum(Object.values(NODE_ENVS));

    const envs = {
      NODE_ENV,
      PORT: get('PORT').required().asPortNumber(),
      IS_PROD: NODE_ENV === NODE_ENVS.prod,
      DB_FILE: get('DATABASE_FILE').required().asString(),
    };

    logger.log(`✅ Environment loaded: ${envs.NODE_ENV}`);
    return envs;
  } catch (error) {
    logger.error('❌ Failed to load environment variables');
    logger.error((error as Error).message);
    process.exit(1);
  }
})();
