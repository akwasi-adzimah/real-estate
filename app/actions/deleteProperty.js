'use server'

import cloudinary from "@/config/cloudinary";
import connectDB from "@/config/database";
import Property from "@/models/Property";
import { revalidatePath } from "next/cache";
import { getSessionUser } from "@/util/getSessionUser";

async function deleteProperty(propertyId) {
  const sessionUser = await getSessionUser();
  const userId = sessionUser?.userId;
  if (!userId) throw new Error("You must be logged in to delete a property.");

  await connectDB();
  const property = await Property.findById(propertyId);
  if (!property) throw new Error("Property not found.");

  if (property.owner.toString() !== userId)
    throw new Error("You are not authorized to delete this property.");

  const publicIds = property.images.map((imageUrl) => {
    const parts = imageUrl.split("/");
    return parts.at(-1).split(".")[0];
  });

  if (publicIds.length > 0) {
    for (let publicId of publicIds) {
      await cloudinary.uploader.destroy("propertypulse/" + publicId);
    }
  }

  await property.deleteOne();
  revalidatePath("/", "layout");
}


export default deleteProperty
