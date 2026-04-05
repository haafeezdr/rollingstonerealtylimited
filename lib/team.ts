import { databases } from "./appwrite";
import { Query } from "appwrite";

export async function getTeam() {
  const res = await databases.listDocuments(
    process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
    process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_ID_TEAM!,
    [Query.orderAsc("order")]
  );

  return res.documents;
}

export async function getFeaturedTeam() {
  const res = await databases.listDocuments(
    process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
    process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_ID_TEAM!,
    [Query.equal("featured", true)]
  );

  return res.documents;
}