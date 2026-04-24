declare interface ApiResponseSuccess<T = unknown> {
  success: true;
  data: T;
}

declare interface ApiResponseError {
  success: false;
  error: string;
}

declare type ApiResponse<T = unknown> =
  | ApiResponseSuccess<T>
  | ApiResponseError;
