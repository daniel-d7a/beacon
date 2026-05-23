import { studentService } from "@/modules/student/student.service";
import { StudentResourceSchema } from "@eyad-mega-store/schemas";
import { ErrorSchema, SuccessSchema } from "@/shared/responses";
import { createRoute, defineOpenAPIRoute } from "@hono/zod-openapi";
import { z } from "zod";

export const listStudentsRoute = defineOpenAPIRoute({
  route: createRoute({
    method: "get",
    path: "/students",
    responses: {
      200: {
        content: { "application/json": { schema: SuccessSchema(z.array(StudentResourceSchema)) } },
        description: "List of students",
      },
    },
  }),
  handler: async (c) => {
    const students = await studentService.getAllStudents();
    const data = z.array(StudentResourceSchema).parse(students);
    return c.json({ success: true, message: "Students fetched", data }, 200);
  }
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
  }
});
