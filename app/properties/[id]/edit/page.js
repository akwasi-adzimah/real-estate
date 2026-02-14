import connectDB from "@/config/database";
import Property from "@/models/Property";
import PropertyEditForm from "@/app/components/PropertyEditForm";
import { notFound, redirect } from "next/navigation";
import { getSessionUser } from "@/util/getSessionUser";
import mongoose from "mongoose";

const EditPropertyPage = async ({ params }) => {
  const { id } = await params;

  if (!mongoose.Types.ObjectId.isValid(id)) return notFound();

  await connectDB();
  const sessionUser = await getSessionUser();
  const userId = sessionUser?.userId;
  if (!userId) redirect("/api/auth/signin");

  const property = await Property.findById(id).lean();
  if (!property) return notFound();
  if (property.owner?.toString() !== userId) return notFound();

  const plainProperty = {
    ...property,
    _id: property._id?.toString(),
    owner: property.owner?.toString(),
    createdAt: property.createdAt?.toISOString?.(),
    updatedAt: property.updatedAt?.toISOString?.(),
  };

  return (
    <section className="bg-blue-50">
      <div className="container m-auto max-w-2xl py-24">
        <div className="bg-white px-6 py-24 mb-4 shadow-md rounded-md border m-4 md:m-0">
          <PropertyEditForm property={plainProperty} />
        </div>
      </div>
    </section>
  );
};

export default EditPropertyPage;
