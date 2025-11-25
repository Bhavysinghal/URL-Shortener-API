import { db } from "../db/index.js"
import { urlsTable } from "../models/url.model.js"

export async function insertUrlInTable(targetURL, shortCode, userId) {
  const [result] = await db
    .insert(urlsTable)
    .values({
      targetURL, // <-- Fix 1: Use the 'targetURL' parameter
      shortCode,
      userId // <-- Fix 2: Use the 'userId' parameter
    })
    .returning({
      id: urlsTable.id,
      shortCode: urlsTable.shortCode,
      targetURL: urlsTable.targetURL
    })
  return [result]
}
