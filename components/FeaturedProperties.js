import connectDB from "@/config/database";
import Property from "@/models/Property";
import FeaturedPropertyCard from "./FeaturedPropertyCard";

const FeaturedProperties = async () => {
  await connectDB();

  const properties = await Property.find({ is_featured: true }).lean();

  if (properties.length === 0) return null;

  return (
    <section className="bg-blue-50 px-4 pt-6 pb-10">
      <div className="container-xl lg:container m-auto">
        <h2 className="text-3xl font-bold text-blue-500 mb-6 text-center">
          Featured Properties
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {properties.map((property) => {
            const id =
              (property?._id && property._id.toString ? property._id.toString() : property._id) ||
              property.id;
            return <FeaturedPropertyCard key={id} property={{ ...property, _id: id }} />;
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperties;
