import {
  HttpException,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';

export const errorHandler = ({
  error,
  logger,
}: {
  error: unknown;
  logger: Logger;
}): never => {
  const defaultMessage = 'Unexpected error, check logs server';

  if (error instanceof HttpException) throw error;

  logger.error(error);
  throw new InternalServerErrorException(defaultMessage);
};
