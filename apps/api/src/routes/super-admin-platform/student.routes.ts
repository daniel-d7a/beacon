import { studentService } from "@/modules/student/student.service";
import { insertStudentSchema, selectStudentSchema, StudentResourceSchema, updateStudentSchema } from "@eyad-mega-store/schemas";
import { ErrorSchema, PaginatedSuccessSchema, SuccessSchema } from "@/shared/responses";
import { createRoute, defineOpenAPIRoute } from "@hono/zod-openapi";
import { z } from "zod";
import { querySchema } from "@/shared/query-builder";
import { paginatedResponse } from "@/shared/pagination";

const listStudentsQuerySchema = querySchema.extend({
  tenantId: z.string().optional(),
  search: z.string().optional(),
});

export const listStudentsRoute = defineOpenAPIRoute({
  route: createRoute({
    method: "get",
    path: "/students",
    request: {
      query: listStudentsQuerySchema,
    },
    responses: {
      200: {
        content: {
          "application/json": {
            schema: PaginatedSuccessSchema(StudentResourceSchema),
          },
        },
        description: "List of students",
      },
    },
  }),
  handler: async (c) => {
    const query = c.req.valid("query");
    const { items, total } = await studentService.getAllStudents(query);

    const { data, meta } = paginatedResponse(
      z.array(StudentResourceSchema).parse(items),
      total,
      query.page || 1,
      query.limit || 10
    );

    return c.json({ success: true, message: "Students fetched", data, meta }, 200);
  },
});

export const createStudentRoute = defineOpenAPIRoute({
  route: createRoute({
    method: "post",
    path: "/students",
    request: {
      body: { content: { "application/json": { schema: insertStudentSchema } } },
    },
    responses: {
      201: {
        content: { "application/json": { schema: SuccessSchema(selectStudentSchema) } },
        description: "Student created",
      },
    },
  }),
  handler: async (c) => {
    const data = c.req.valid("json");

    const student = await studentService.createStudent(data);

    const result = StudentResourceSchema.parse(student);

    return c.json({ success: true, message: "Student created", data: result }, 201);
  },
});

export const updateStudentRoute = defineOpenAPIRoute({
  route: createRoute({
    method: "patch",
    path: "/students/{id}",
    request: {
      params: z.object({ id: z.string() }),
      body: { content: { "application/json": { schema: updateStudentSchema } } },
    },
    responses: {
      200: {
        content: { "application/json": { schema: SuccessSchema(selectStudentSchema) } },
        description: "Student updated",
      },
    },
  }),
  handler: async (c) => {
    const { id } = c.req.valid("param");
    const data = c.req.valid("json");

    const student = await studentService.updateStudent(id, data);

    const result = StudentResourceSchema.parse(student);

    return c.json({ success: true, message: "Student updated", data: result }, 200);
  },
});

export const deleteStudentRoute = defineOpenAPIRoute({
  route: createRoute({
    method: "delete",
    path: "/students/{id}",
    request: {
      params: z.object({ id: z.string() }),
    },
    responses: {
      200: {
        content: { "application/json": { schema: SuccessSchema(z.null()) } },
        description: "Student deleted",
      },
    },
  }),
  handler: async (c) => {
    const { id } = c.req.valid("param");
    await studentService.deleteStudent(id);
    return c.json({ success: true, message: "Student deleted", data: null }, 200);
  },
});

export const getStudentRoute = defineOpenAPIRoute({
  route: createRoute({
    method: "get",
    path: "/students/{id}",
    request: { params: z.object({ id: z.string() }) },
    responses: {
      200: {
        content: { "application/json": { schema: SuccessSchema(StudentResourceSchema) } },
        description: "Student profile",
      },
      404: {
        content: { "application/json": { schema: ErrorSchema } },
        description: "Student not found",
      },
    },
  }),
  handler: async (c) => {
    const { id } = c.req.valid("param");
    const student = await studentService.getStudentById(id);

    if (!student) return c.json({ success: false, message: "Student not found" }, 404);

    const data = StudentResourceSchema.parse(student);
    return c.json({ success: true, message: "Student fetched", data }, 200);
  },
});
