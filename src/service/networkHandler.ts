export interface RequestOptions {
  headers?: Record<string, string>;
  body?: unknown;
  params?: Record<string, string>;
  skipAuth?: boolean;
}

const getDefaultHeaders = (opts?: {
  skipAuth?: boolean;
}): Record<string, string> => {
  const token = localStorage.getItem("authToken");
  const country = localStorage.getItem("selectedCountry") || "QA";

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "x-language": "en",
  };

  if (!opts?.skipAuth && token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  headers["x-country"] = country;

  return headers;
};

const clearOrbitAuth = (): void => {
  for (const k of [
    "authToken",
    "userRole",
    "vendorId",
    "vendorName",
    "userName",
    "expiresAt",
  ] as const) {
    localStorage.removeItem(k);
  }
};

// Expired/invalid token: clear storage and go to login.
const handleUnauthorized = (): void => {
  clearOrbitAuth();
  if (window.location.pathname === "/login") {
    return;
  }
  window.location.assign("/login");
};

/**
 * Handle response errors
 */
const handleResponseError = async (response: Response): Promise<never> => {
  if (response.status === 401) {
    handleUnauthorized();
  }

  let errorMessage = `HTTP error! status: ${response.status}`;
  let errorCode = "";
  try {
    const errorData: {
      code?: string;
      error?: string;
      errorCode?: string;
      message?: string;
    } = await response.json();
    errorCode = errorData.code ?? errorData.errorCode ?? "";
    if (typeof errorData.error === "string" && errorData.error) {
      errorMessage = errorData.error;
    } else if (errorData.message) {
      errorMessage = errorData.message;
    } else if (errorCode) {
      errorMessage = errorCode;
    }
  } catch {
    // If response is not JSON, use default error message
  }
  const error = new Error(errorMessage);
  const httpError = error as Error & {
    status: number;
    code?: string;
    errorCode?: string;
  };
  httpError.status = response.status;
  if (errorCode) {
    httpError.code = errorCode;
    httpError.errorCode = errorCode;
  }
  throw error;
};

/**
 * GET request
 */
export const get = async <T = unknown>(
  url: string,
  options?: RequestOptions,
): Promise<T> => {
  const queryParams = options?.params
    ? `?${new URLSearchParams(options.params).toString()}`
    : "";
  const fullUrl = `${url}${queryParams}`;

  const defaultHeaders = getDefaultHeaders({ skipAuth: options?.skipAuth });
  const mergedHeaders = {
    ...defaultHeaders,
    ...options?.headers,
  };

  const response = await fetch(fullUrl, {
    method: "GET",
    headers: mergedHeaders,
  });

  if (!response.ok) {
    await handleResponseError(response);
  }

  return response.json();
};

const getAuthFileHeaders = (opts?: {
  skipAuth?: boolean;
}): Record<string, string> => {
  const token = localStorage.getItem("authToken");
  const country = localStorage.getItem("selectedCountry") || "QA";
  const headers: Record<string, string> = {
    "x-country": country,
    "x-language": "en",
  };
  if (!opts?.skipAuth && token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  return headers;
};

/**
 * GET that returns a binary body (e.g. CSV). Omits `Content-Type: application/json` so the server
 * can respond with the correct `Content-Type` for the file.
 */
export const getBlob = async (
  url: string,
  options?: RequestOptions,
): Promise<Blob> => {
  const queryParams = options?.params
    ? `?${new URLSearchParams(options.params).toString()}`
    : "";
  const fullUrl = `${url}${queryParams}`;

  const response = await fetch(fullUrl, {
    method: "GET",
    headers: {
      ...getAuthFileHeaders({ skipAuth: options?.skipAuth }),
      ...options?.headers,
    },
  });

  if (!response.ok) {
    await handleResponseError(response);
  }

  return response.blob();
};

/**
 * POST request
 */
export const post = async <T = unknown>(
  url: string,
  body?: unknown,
  options?: RequestOptions,
): Promise<T> => {
  const defaultHeaders = getDefaultHeaders({ skipAuth: options?.skipAuth });
  const mergedHeaders = {
    ...defaultHeaders,
    ...options?.headers,
  };

  const response = await fetch(url, {
    method: "POST",
    body: JSON.stringify(body || options?.body),
    headers: mergedHeaders,
  });

  if (!response.ok) {
    await handleResponseError(response);
  }

  return response.json();
};

/**
 * PUT request
 */
export const put = async <T = unknown>(
  url: string,
  body?: unknown,
  options?: RequestOptions,
): Promise<T> => {
  const defaultHeaders = getDefaultHeaders({ skipAuth: options?.skipAuth });
  const mergedHeaders = {
    ...defaultHeaders,
    ...options?.headers,
  };

  const response = await fetch(url, {
    method: "PUT",
    body: JSON.stringify(body || options?.body),
    headers: mergedHeaders,
  });

  if (!response.ok) {
    await handleResponseError(response);
  }

  return response.json();
};

/**
 * PATCH request
 */
export const patch = async <T = unknown>(
  url: string,
  body?: unknown,
  options?: RequestOptions,
): Promise<T> => {
  const defaultHeaders = getDefaultHeaders({ skipAuth: options?.skipAuth });
  const mergedHeaders = {
    ...defaultHeaders,
    ...options?.headers,
  };

  const response = await fetch(url, {
    method: "PATCH",
    body: JSON.stringify(body || options?.body),
    headers: mergedHeaders,
  });

  if (!response.ok) {
    await handleResponseError(response);
  }

  return response.json();
};

/**
 * DELETE request
 */
export const del = async <T = unknown>(
  url: string,
  options?: RequestOptions,
): Promise<T> => {
  const defaultHeaders = getDefaultHeaders({ skipAuth: options?.skipAuth });
  const mergedHeaders = {
    ...defaultHeaders,
    ...options?.headers,
  };

  const response = await fetch(url, {
    method: "DELETE",
    headers: mergedHeaders,
  });

  if (!response.ok) {
    await handleResponseError(response);
  }

  return response.json();
};
