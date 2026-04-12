import { databases, storage } from "./appwrite";
import { ID } from "appwrite";

/* ENV (SAFE) */
const DATABASE_ID = process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!;
const COLLECTION_ID = process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_ID_BLOG!;
const BUCKET_ID = process.env.NEXT_PUBLIC_APPWRITE_BUCKET_ID!;

/* GET BLOGS */
export async function getBlogs() {
  try {
    const res = await databases.listDocuments(
      DATABASE_ID,
      COLLECTION_ID
    );

    return res.documents;
  } catch (error) {
    console.error("Error fetching blogs:", error);
    return [];
  }
}

/* CREATE BLOG */
export async function createBlog(formData: FormData) {
  try {
    const file = formData.get("image") as File | null;
    const title = formData.get("title") as string;
    const description = formData.get("description") as string;

    if (!file || !title || !description) {
      throw new Error("Missing required fields");
    }

    /* Upload image */
    const uploaded = await storage.createFile(
      BUCKET_ID,
      ID.unique(),
      file
    );

    /* FIX: convert to string URL */
    const imageUrl = storage
      .getFileView(BUCKET_ID, uploaded.$id)
      .toString();

    /* Create document */
    return await databases.createDocument(
      DATABASE_ID,
      COLLECTION_ID,
      ID.unique(),
      {
        title,
        description,
        image: imageUrl,
        createdAt: new Date().toISOString(),
      }
    );
  } catch (error) {
    console.error("Error creating blog:", error);
    throw error;
  }
}

/* DELETE BLOG */
export async function deleteBlog(id: string) {
  try {
    return await databases.deleteDocument(
      DATABASE_ID,
      COLLECTION_ID,
      id
    );
  } catch (error) {
    console.error("Error deleting blog:", error);
    throw error;
  }
}

export async function updateBlog(id: string, formData: FormData) {
  try {
    const file = formData.get("image") as File | null;
    const title = formData.get("title") as string;
    const description = formData.get("description") as string;

    let imageUrl: string | undefined;

    /* If new image uploaded */
    if (file && file.size > 0) {
      const uploaded = await storage.createFile(
        BUCKET_ID,
        ID.unique(),
        file
      );

      imageUrl = storage
        .getFileView(BUCKET_ID, uploaded.$id)
        .toString();
    }

    return await databases.updateDocument(
      DATABASE_ID,
      COLLECTION_ID,
      id,
      {
        title,
        description,
        ...(imageUrl && { image: imageUrl }),
      }
    );
  } catch (error) {
    console.error("Error updating blog:", error);
    throw error;
  }
}