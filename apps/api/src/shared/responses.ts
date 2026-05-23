import { z } from '@hono/zod-openapi'
import { Context } from 'hono'
import { ContentfulStatusCode } from 'hono/utils/http-status'
import { ZodSchema } from 'zod'

export const successResponse = (c: Context, data: any, message = 'Success', status: ContentfulStatusCode = 200) => {
  return c.json({
    success: true,
    message,
    data,
  }, status)
}

export const errorResponse = (c: Context, message = 'Error', status: ContentfulStatusCode = 400, errors?: any) => {
  return c.json({
    success: false,
    message,
    errors,
  }, status)
}

export const SuccessSchema = (dataSchema: ZodSchema) => z.object({
  success: z.boolean().openapi({ example: true }),
  message: z.string().openapi({ example: 'Success' }),
  data: dataSchema
})

export const ErrorSchema = z.object({
  success: z.boolean().openapi({ example: false }),
  message: z.string().openapi({ example: 'Error message' }),
  errors: z.any().optional()
})
