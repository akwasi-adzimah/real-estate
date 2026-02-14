import PropertyHeaderImage from "@/components/PropertyHeaderImage";
import connectDB from "@/config/database";
import Property from "@/models/Property";
import { notFound } from "next/navigation";
import PropertyDetails from "@/components/PropertyDetails";
import Link from "next/link";
import { FaArrowLeft } from "react-icons/fa6";
import PropertyImages from "@/components/PropertyImages";
import mongoose from "mongoose";
import BookmarkButton from "@/components/BookmarkButton";
import ShareButtons from "@/components/ShareButtons";
import PropertyContactForm from "@/components/PropertyContactForm";
const PropertyPage = async ({ params }) => {
  const { id } = await params;

  // Guard against invalid ObjectId strings
  if (!mongoose.Types.ObjectId.isValid(id)) return notFound();

  await connectDB();
  const propertyDoc = await Property.findById(id).lean();
  if (!propertyDoc) return notFound();

  const property = {
    ...propertyDoc,
    _id: propertyDoc._id?.toString(),
    owner: propertyDoc.owner?.toString(),
    createdAt: propertyDoc.createdAt?.toISOString?.(),
    updatedAt: propertyDoc.updatedAt?.toISOString?.(),
  };

  const heroImage = property.images?.[0] || property.image || "a1.jpg";

  return (
    <>
      <PropertyHeaderImage image={heroImage} />
      <section>
        <div className="container m-auto py-10 px-6">
          <Link href="/properties" className="text-blue-700 hover:text-blue-800 flex items-center">
            <FaArrowLeft className="mr-2" /> Back to Properties
          </Link>
        </div>
      </section>
      {/*<!-- Property Info -->*/}
      <section className="bg-blue-50">
        <div className="container m-auto py-10 px-6">
          <div className="grid grid-cols-1 md:grid-cols-70/30 w-full gap-6">
            <PropertyDetails property={property} />

            {/*<!-- Sidebar placeholders removed for now -->*/}
            <aside className="hidden md:block">
              <div className="space-y-4">
                <BookmarkButton property={property} />
                <ShareButtons property={property}/>
                <PropertyContactForm property={property}/>    
              </div>

            </aside>
          </div>
        </div>
      </section>

      <PropertyImages images={property.images} />
    </>
  );
};

export default PropertyPage;
