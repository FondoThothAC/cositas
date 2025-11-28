
import { NextResponse, type NextRequest } from 'next/server';

// Middleware está temporalmente desactivado para resolver un error de runtime.
// La lógica de redirección será restaurada usando un método compatible.
export function middleware(request: NextRequest) {
  return NextResponse.next();
}

export const config = {
  matcher: [
    // No ejecutar el middleware en ninguna ruta por ahora.
  ],
};
