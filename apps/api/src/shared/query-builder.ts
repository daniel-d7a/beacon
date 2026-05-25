import { SQL, Table, and, asc, desc, eq, getTableColumns } from 'drizzle-orm'
import { z } from 'zod'
import { paginationSchema } from './pagination'

export const querySchema = paginationSchema.extend({
  sortBy: z.string().optional(),
  sortOrder: z.enum(['asc', 'desc']).optional().default('asc'),
})

export type QueryParams = z.infer<typeof querySchema>

export type CustomFilters = {
  [key: string]: (value: string) => SQL | undefined
}

export function buildWhereClause<TTable extends Table>(
  table: TTable,
  filters: Record<string, unknown>,
  customHandlers: CustomFilters = {}
): SQL | undefined {
  const columns = getTableColumns(table)
  const conditions: (SQL | undefined)[] = []

  for (const [key, value] of Object.entries(filters)) {
    if (value === undefined || value === null || value === '') continue

    // Priority 1: Custom Handlers
    if (customHandlers[key]) {
      conditions.push(customHandlers[key](value as string))
      continue
    }

    // Priority 2: Standard Columns (Exact match)
    if (columns[key]) {
      conditions.push(eq(columns[key], value))
    }
  }

  const filteredConditions = conditions.filter((condition): condition is SQL => condition !== undefined)
  return filteredConditions.length > 0 ? and(...filteredConditions) : undefined
}

export function buildOrderBy<TTable extends Table>(
  table: TTable,
  sortBy?: string,
  sortOrder: 'asc' | 'desc' = 'asc'
): SQL {
  const columns = getTableColumns(table)
  const column = (sortBy && columns[sortBy]) || columns['id'] || Object.values(columns)[0]

  return sortOrder === 'desc' ? desc(column) : asc(column)
}
