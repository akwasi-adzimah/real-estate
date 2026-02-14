import connectDB from '@/config/database';
import Property from '@/models/Property';
import PropertyCard from './PropertyCard';
import Link from 'next/link';


const HomeProperties = async ()=>{
    await connectDB();
    const recentProperties = await Property.find({})
    .sort({createdAt: -1})
    .limit(6)
    .lean();
    return (
        <section className='px-4 py-6'>
            <div className='container-xl lg:container m-auto px-4 py-6'>
                {recentProperties.length === 0 ? (<p>No properties found</p>) : (
                <>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {recentProperties.map((property) => {
                                const key =
                                  (property?._id && property._id.toString ? property._id.toString() : property._id) ||
                                  property.id;
                                return <PropertyCard key={key} property={{ ...property, _id: key }} />;
                            })}
                        </div>
                        <section className='m-auto max-w-lg my-10 px-6>'>
                    <Link href = '/properties' className='w-full text-center bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg 
                    focus:outline-none focus:ring focus:ring-blue-500 block mx-auto'>
                        View All Properties
                    </Link>

                        </section>
    
                </>       
                 
                    
                )}
        
            </div>
        </section>

        
    )
    
}
export default HomeProperties;
