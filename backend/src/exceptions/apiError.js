class ApiError extends Error {
  constructor(status, code, message, details = undefined) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }

  static badRequest(message, details) {
    return new ApiError(400, 'validation_error', message, details);
  }

  static unauthorized(message = 'Se requiere autenticación.') {
    return new ApiError(401, 'unauthorized', message);
  }

  static forbidden(message = 'No tenés permisos para realizar esta operación.') {
    return new ApiError(403, 'forbidden', message);
  }

  static notFound(message = 'El recurso solicitado no existe.') {
    return new ApiError(404, 'not_found', message);
  }

  static conflict(message = 'El recurso ya existe.') {
    return new ApiError(409, 'conflict', message);
  }

  static unavailable(message = 'La administración no está configurada.') {
    return new ApiError(503, 'admin_unavailable', message);
  }
}

module.exports = { ApiError };
