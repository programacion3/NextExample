// src/store/api/bancosApi.ts
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { Credit , Cobranza} from '@/types/credit'

export type GetDepositosBBVAParams = {
  fecha1: string
  fecha2: string
}

export const bancosApi = createApi({
  reducerPath: 'bancosApi',
  baseQuery: fetchBaseQuery({
    baseUrl: '/api/bancos',
  }),
  endpoints: (builder) => ({
    getDepositosBBVA: builder.query<Credit[], GetDepositosBBVAParams>({
      query: ({ fecha1, fecha2 }) => ({
        url: '/depositos',
        method: 'GET',
        params: {
          fecha1,
          fecha2,
        },
      }),
    }),

    getCobranzaBBVA: builder.query<Cobranza[], GetDepositosBBVAParams>({
      query: ({ fecha1, fecha2 }) => ({
        url: '/cobranza',
        method: 'GET',
        params: {
          fecha1,
          fecha2,
        },
      }),
    }),




  }),
})

export const { useGetDepositosBBVAQuery, useGetCobranzaBBVAQuery } = bancosApi