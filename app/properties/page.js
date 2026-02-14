import Property from "@/models/Property";
import connectDB from "@/config/database";
import PropertyCard from "@/components/PropertyCard";
import Pagination from "@/components/pagination";
import PropertySearchForm from "@/components/PropertySearchForm";

const PropertiesPage = async ({ searchParams: {pageSize = 9, page = 1}}) => {

  await connectDB();
 
  const skip = (page -1) * pageSize;
  const total = await Property.countDocuments({});
  const properties = await Property.find({}).skip(skip).limit(pageSize).lean();
  const showPagination = total > pageSize;

  return (
    <> 
  <section className='bg-blue-700 py-4'>
    <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center'>
      <PropertySearchForm />
    </div>
  </section>
  <section className='bg-blue-50'>
    <div className="px-4 py-6">
      <div className="container-xl lg:container m-auto px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {properties.map((property, index) => {
            const id =
              (property?._id && property._id.toString ? property._id.toString() : property._id) ??
              property.id ??
              index;

            return <PropertyCard key={id} property={{ ...property, _id: id }} />;
          })}
          
        </div>
      </div>
      {showPagination && (
      <Pagination 
      page={parseInt(page)}
      pageSize={parseInt(pageSize)}
      totalItems={total}
      />
      )
      }
    </div>
    </section>
    </>
  );
};

export default PropertiesPage;
