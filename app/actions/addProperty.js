'use server'
import connectDB from '@/config/database';
import Property from '@/models/Property';
import {revalidatePath} from 'next/cache';
import {redirect} from 'next/navigation';
import {getSessionUser} from '@/util/getSessionUser';
import cloudinary from '@/config/cloudinary';

async function addProperty(formData) {
    await connectDB();

    const sessionUser = await getSessionUser();
    if(!sessionUser || !sessionUser.userId){
        throw new Error('You must be logged in to add a property.');
    }
    const {userId} = sessionUser;

    const amenities = formData.getAll('amenities');

    const images = formData.getAll('images')
    .filter((image) => image.name !== '') // Remove 'undefined' values
    ;
    
    const propertyData = {
        owner: userId,
        name: formData.get('name'),
        type: formData.get('type'),
        description: formData.get('description'),
        location: {
            street: formData.get('location.street'),
            city: formData.get('location.city'),
            state: formData.get('location.state'),
            zipcode: formData.get('location.zipcode')
        },
        beds: Number(formData.get('beds')),
        baths: Number(formData.get('baths')),
        square_feet: Number(formData.get('square_feet')),
        amenities,
        rates: {
            weekly: Number(formData.get('rates.weekly')) || 0,
            nightly: Number(formData.get('rates.nightly')) || 0,
            monthly: Number(formData.get('rates.monthly')) || 0
        },
        seller_info: {
            name: formData.get('seller_info.name'),
            email: formData.get('seller_info.email'),
            phone: formData.get('seller_info.phone')
        },
    };

    const imageUrls = [];
    for (const imageFile of images){
        const imageBuffer = await imageFile.arrayBuffer();
        const imageArray = Array.from(new Uint8Array(imageBuffer));
        const imageData = Buffer.from(imageArray);

        // convert the image data to base64
        const imageBase64 = imageData.toString('base64');

        // Make request to upload to Cloudinary
        const result = await cloudinary.uploader.upload(
            `data:image/png;base64,${imageBase64}`,
            {
                folder: 'propertypulse'
            }
        );
        imageUrls.push(result.secure_url);
    }

    propertyData.images = imageUrls;


    const newProperty = new Property(propertyData);
    await newProperty.save();
    revalidatePath('/', 'layout');
    redirect(`/properties/${newProperty._id}`);
}


export default addProperty
