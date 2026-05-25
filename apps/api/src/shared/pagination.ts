import { z } from 'zod'

export const paginationSchema = z.object({
  page: z.string().optional().transform((v) => (v ? parseInt(v) : 1)),
  limit: z.string().optional().transform((v) => (v ? parseInt(v) : 10)),
})

export type PaginationQuery = z.infer<typeof paginationSchema>

export const getPagination = (query: PaginationQuery) => {
  const limit = query.limit || 10
  const offset = ((query.page || 1) - 1) * limit
  return { limit, offset }
}

export const paginatedResponse = <TData>(data: TData[], total: number, page: number, limit: number) => {
  return {
    data,
    meta: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  }
}
