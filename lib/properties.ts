import { databases } from "./appwrite";
import { Query } from "appwrite";

export async function getProperties() {
  const res = await databases.listDocuments(
    process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
    process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_ID!,
    [Query.orderDesc("$createdAt")]
  );

  return res.documents;
}

export async function getProperty(slug: string) {
  if (!slug) return null;

  const res = await databases.listDocuments(
    process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
    process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_ID!,
    [Query.equal("slug", slug)]
  );

  return res.documents[0];
}