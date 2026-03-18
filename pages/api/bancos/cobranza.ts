// pages/api/bancos/depositos.ts
import type { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Método no permitido' })
  }

  try {
    const { fecha1, fecha2 } = req.query

    if (!fecha1 || !fecha2) {
      return res.status(400).json({
        message: 'fecha1 y fecha2 son requeridos',
      })
    }

    const baseUrl = process.env.BANCOS_API_URL
    const usuario = process.env.BANCOS_USUARIO
    const clave = process.env.BANCOS_CLAVE

    if (!baseUrl || !usuario || !clave) {
      return res.status(500).json({
        message: 'Faltan variables de entorno',
      })
    }

    const url = new URL(`${baseUrl}/user/list`)
    url.searchParams.set('fecha1', String(fecha1))
    url.searchParams.set('fecha2', String(fecha2))
    url.searchParams.set('metodo', 'getCobranzaAPLICADA')

    const response = await fetch(url.toString(), {
      method: 'GET',
      headers: {
        'X-Usuario': usuario,
        'X-Clave': clave,
      },
    })

    const contentType = response.headers.get('content-type') || ''
    const data = contentType.includes('application/json')
      ? await response.json()
      : await response.text()

    return res.status(response.status).json(data)
  } catch (error) {
    return res.status(500).json({
      message: 'Error interno',
      error: error instanceof Error ? error.message : 'Error desconocido',
    })
  }
}