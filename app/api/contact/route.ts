import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Log de la información del contacto en consola
    console.log('=== NUEVO CONTACTO RECIBIDO ===');
    console.log('Fecha:', new Date().toISOString());
    console.log('Nombre:', body.name);
    console.log('Email:', body.email);
    console.log('Empresa:', body.company);
    console.log('Mensaje:', body.message);
    console.log('================================');
    
    // Simular delay para procesamiento
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // En un entorno real, aquí se enviaría el email o se guardaría en base de datos
    // Por ahora solo retornamos 200 como se solicita
    
    return NextResponse.json(
      { 
        success: true, 
        message: 'Mensaje recibido exitosamente' 
      },
      { status: 200 }
    );
    
  } catch (error) {
    console.error('Error en API de contacto:', error);
    
    return NextResponse.json(
      { 
        success: false, 
        message: 'Error interno del servidor' 
      },
      { status: 500 }
    );
  }
}
