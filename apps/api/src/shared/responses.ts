import { Context } from 'hono'
import { StatusCode } from 'hono/utils/http-status'

export const successResponse = (c: Context, data: any, message = 'Success', status: StatusCode = 200) => {
  return c.json({
    success: true,
    message,
    data,
  }, status)
}

export const errorResponse = (c: Context, message = 'Error', status: StatusCode = 400, errors?: any) => {
  return c.json({
    success: false,
    message,
    errors,
  }, status)
}
