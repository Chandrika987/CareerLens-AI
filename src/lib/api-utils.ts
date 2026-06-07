import { NextResponse } from "next/server";
import { ZodError } from "zod";

export function apiSuccess<T>(data: T, status = 200) {
  return NextResponse.json({ success: true, data }, { status });
}

export function apiError(message: string, status = 400) {
  return NextResponse.json({ success: false, error: message }, { status });
}

export function handleApiError(error: unknown) {
  if (error instanceof ZodError) {
    return apiError(error.errors.map((e) => e.message).join(", "), 400);
  }
  if (error instanceof Error) {
    console.error("API Error:", error.message);
    return apiError(error.message, 500);
  }
  return apiError("An unexpected error occurred", 500);
}
