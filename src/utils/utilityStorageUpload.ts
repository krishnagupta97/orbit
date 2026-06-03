import { post } from "../service/networkHandler";
import { STORAGE_BASE_URL } from "../service/endpoints";

const UPLOAD_TYPE = "UTILITY" as const;

const ALLOWED_IMAGE = new Set(["image/png", "image/jpeg"]);
export const UTILITY_IMAGE_MAX_MB = 10;

export type StorageSignedUrlPayload = {
  uploadUrl: string;
  fileUrl: string;
  path: string;
  expiresInSeconds?: number;
};

function isSignedShape(x: unknown): x is StorageSignedUrlPayload {
  if (!x || typeof x !== "object") return false;
  const o = x as Record<string, unknown>;
  return (
    typeof o.uploadUrl === "string" &&
    typeof o.fileUrl === "string" &&
    typeof o.path === "string"
  );
}

function parseSignedResponse(raw: unknown): StorageSignedUrlPayload {
  if (isSignedShape(raw)) return raw;
  if (raw && typeof raw === "object" && "data" in (raw as object)) {
    const inner = (raw as { data: unknown }).data;
    if (isSignedShape(inner)) return inner;
  }
  throw new Error("Unexpected signed-URL response");
}

export async function getUtilityStorageSignedUrl(params: {
  fileName: string;
  contentType: string;
  isPublic?: boolean;
}): Promise<StorageSignedUrlPayload> {
  const res = await post<unknown>(`${STORAGE_BASE_URL}/signed-url`, {
    type: UPLOAD_TYPE,
    fileName: params.fileName,
    contentType: params.contentType,
    isPublic: params.isPublic ?? true,
  });
  return parseSignedResponse(res);
}

export async function uploadToStorageUrl(
  uploadUrl: string,
  file: BodyInit,
  contentType: string,
): Promise<Response> {
  const r = await fetch(uploadUrl, {
    method: "PUT",
    headers: { "Content-Type": contentType },
    body: file,
  });
  if (!r.ok) {
    const text = await r
      .text()
      .catch(() => `Upload failed with status ${r.status}`);
    throw new Error(text || `Upload failed with status ${r.status}`);
  }
  return r;
}

export function validateUtilityImageFile(
  file: File,
  maxSizeMb: number,
): string | null {
  if (!ALLOWED_IMAGE.has(file.type)) {
    return "Please choose a PNG or JPEG image.";
  }
  if (file.size > maxSizeMb * 1024 * 1024) {
    return `Image must be at most ${maxSizeMb} MB.`;
  }
  return null;
}

export async function uploadUtilityImage(
  file: File,
): Promise<StorageSignedUrlPayload> {
  const err = validateUtilityImageFile(file, UTILITY_IMAGE_MAX_MB);
  if (err) throw new Error(err);
  const signed = await getUtilityStorageSignedUrl({
    fileName: file.name,
    contentType: file.type,
  });
  await uploadToStorageUrl(signed.uploadUrl, file, file.type);
  return signed;
}
