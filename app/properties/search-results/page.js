import connectDB from "@/config/database";
import Property from "@/models/Property";
import Link from "next/link";
import PropertyCard from "@/components/PropertyCard";
import PropertySearchForm from "@/components/PropertySearchForm";
import { FaArrowAltCircleLeft } from "react-icons/fa";


const SearchResultsPage = async ({ searchParams }) => {
    await connectDB();

    const resolvedParams = await searchParams;
    const location = (resolvedParams?.location || '').trim();
    const propertyType = (resolvedParams?.propertyType || 'All').trim();

    const query = {};

    if (location) {
        const locationPattern = new RegExp(location, 'i');
        query.$or = [
            {name: locationPattern},
            {'location.city': locationPattern},
            {'location.street': locationPattern},
            {'location.state': locationPattern},
            {'location.zipcode': locationPattern},
        ];
    }

    // Only check for property if its no 'all'
    if (propertyType && propertyType !== 'All') {
        query.type = new RegExp(propertyType, 'i');
    }

    const propertiesQueryResults = await Property.find(query).lean();
    const properties = propertiesQueryResults.map((property) => ({
        ...property,
        _id: property._id?.toString(),
    }));

    return (
        <>
        <section className='bg-blue-50'>
            <div className='max-w-7xl mx-auto px-4 flex flex-col items-start sm:px-6 lg:px-8'>
                <PropertySearchForm />
            </div>
        </section>
        <section className='px-4 py-6'>
            <div className='container-xl lg:container m-auto px-4 py-6'>
                <Link href = '/properties' 
                className='w-full text-center bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg 
                focus:outline-none focus:ring focus:ring-blue-500 block mx-auto'>
                    <FaArrowAltCircleLeft className='inline-block mr-2'/> Back to Properties
                    </Link>
            <h1 className='text-3xl font-bold mb-4'>Search Results</h1>
            {properties.length === 0 ? (<p>No properties found</p>) : (
                <>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {properties.map((property) => (
                            <PropertyCard key={property._id} property={property} />
                        ))}
                    </div>
                </>
            )}
            </div>
        </section>
        </>
    )



}

export default SearchResultsPage
