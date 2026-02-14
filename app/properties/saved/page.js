import PropertyCard from '@/components/PropertyCard';
import connectDB from '@/config/database';
import User from '@/models/Users';
import {getSessionUser} from '@/util/getSessionUser';

 const SavedPropertiesPage = async () => {
    await connectDB();

    const sessionUser = await getSessionUser();
    const {userId} = sessionUser;

    //NOTE: here we can make one database query by using Model.populate.

    const {bookmarks} = await User.findById(userId).populate('bookmarks').lean();

    return  (
        <section className='px-4 py-6'>
            <div className='container-xl lg:container m-auto px-4 py-6'>
                <h1 className='text-2xl font-bold mb-4'>Saved Properties</h1>
                {bookmarks.length === 0 ? (<p>No properties found</p>) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {bookmarks.map((property) => {
                        const key =
                          (property?._id && property._id.toString ? property._id.toString() : property._id) ||
                          property.id;
                        return <PropertyCard key={key} property={{ ...property, _id: key }} />;
                    })}
                </div>
                )}
            </div>
        </section>
    );
}
 
export default SavedPropertiesPage;