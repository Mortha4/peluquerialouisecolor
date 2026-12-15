const { ApiError } = require('./apiError');

function toApiError(error) {
  if (error instanceof ApiError) return error;
  console.error('[catalog-api] Error interno:', error);
  return new ApiError(500, 'internal_error', 'Ocurrió un error interno.');
}

function errorBody(error) {
  const body = {
    error: {
      code: error.code,
      message: error.message,
    },
  };
  if (error.details !== undefined) body.error.details = error.details;
  return body;
}

module.exports = { toApiError, errorBody };
