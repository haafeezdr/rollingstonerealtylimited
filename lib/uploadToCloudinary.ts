
import { account } from "@/lib/appwrite";

type UploadKind = "image" | "video" | "flyer";

const MAX_SIZES: Record<UploadKind, number> = {
  image: 10 * 1024 * 1024,
  video: 100 * 1024 * 1024,
  flyer: 10 * 1024 * 1024,
};

const ALLOWED_TYPES: Record<UploadKind, string[]> = {
  image: ["image/jpeg", "image/png", "image/webp"],
  video: ["video/mp4", "video/quicktime", "video/webm"],
  flyer: [
    "application/pdf",
    "image/jpeg",
    "image/png",
    "image/webp",
  ],
};

export async function uploadToCloudinary(
  file: File,
  kind: UploadKind,
  onProgress?: (percentage: number) => void
): Promise<string> {
  if (!ALLOWED_TYPES[kind].includes(file.type)) {
    throw new Error("This file type is not supported.");
  }

  if (file.size > MAX_SIZES[kind]) {
    throw new Error(
      `File is too large. Maximum allowed size is ${
        MAX_SIZES[kind] / (1024 * 1024)
      } MB.`
    );
  }

  // Get a fresh JWT from the logged-in Appwrite account.
  const jwtResponse = await account.createJWT();

  const authResponse = await fetch("/api/upload/signature", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${jwtResponse.jwt}`,
    },
    body: JSON.stringify({ kind }),
  });

  const authData = await authResponse.json();

  if (!authResponse.ok) {
    throw new Error(authData.error || "Upload authorization failed.");
  }

  const formData = new FormData();

  formData.append("file", file);
  formData.append("api_key", authData.apiKey);
  formData.append("timestamp", String(authData.timestamp));
  formData.append("folder", authData.folder);
  formData.append("signature", authData.signature);

  const uploadUrl =
    `https://api.cloudinary.com/v1_1/${authData.cloudName}/` +
    `${authData.resourceType}/upload`;

  // XMLHttpRequest provides upload progress.
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();

    xhr.open("POST", uploadUrl);

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable && onProgress) {
        const percentage = Math.round(
          (event.loaded / event.total) * 100
        );

        onProgress(percentage);
      }
    };

    xhr.onload = () => {
      try {
        const result = JSON.parse(xhr.responseText);

        if (xhr.status < 200 || xhr.status >= 300) {
          reject(
            new Error(result.error?.message || "Cloudinary upload failed.")
          );
          return;
        }

        if (!result.secure_url) {
          reject(new Error("Cloudinary did not return a secure URL."));
          return;
        }

        resolve(result.secure_url);
      } catch {
        reject(new Error("Invalid Cloudinary response."));
      }
    };

    xhr.onerror = () => {
      reject(new Error("Network error during upload."));
    };

    xhr.onabort = () => {
      reject(new Error("Upload cancelled."));
    };

    xhr.send(formData);
  });
}
