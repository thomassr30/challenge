import type { NextFunction, Request, Response } from 'express';

export function notFound(req: Request, res: Response) {
  res.status(404).json({ message: 'Ruta no encontrada' });
}

// Express necesita los cuatro parámetros para reconocerlo como manejador de errores.
export function errorHandler(
  error: Error & { status?: number },
  req: Request,
  res: Response,
  next: NextFunction,
) {
  console.error(error);

  if (error.status === 400) {
    res.status(400).json({ message: 'La petición no es válida' });
    return;
  }

  res.status(500).json({ message: 'Error interno del servidor' });
}