import PropertyEditForm from "@/app/components/PropertyEditForm";
import connectDB from "@/config/database";
import Property from "@/models/Property";
const PropertyEditPage = async ({params}) =>{
    await connectDB();

    const propertyDoc = await Property.findById(params.id).lean()    //({id: params.id}).)

    if(!propertyDoc){
        return <h1>Property not found</h1>
    }



    return (
        <section className='bg-blue-50'>
            <div className='container m-auto max-w-2xl py-24'>
                <div className='bg-white px-6 py-24 mb-4 shadow-md rounded-md border m-4 md:m-0'>
                    <PropertyEditForm />
                </div>
            </div>
        </section>
    )

}
export default PropertyEditPage;