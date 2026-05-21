export interface ApiSuccessResponse<T> {
  success: true;
  data: T;
}

export interface ApiErrorResponse {
  success: false;
  error: { message: string; code?: string };
}

export type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse;

export interface HealthCheckResponse {
  status: "ok";
  timestamp: string;
}

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: string;
}

export type Priority = "high" | "medium" | "low";

export interface KanbanColumn {
  id: string;
  title: string;
  isDefault: boolean;
  createdAt: string;
}

export interface KanbanCard {
  id: string;
  columnId: string;
  title: string;
  description?: string;
  priority?: Priority;
  dueDate?: string;
  createdAt: string;
}
