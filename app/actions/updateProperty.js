'use server';

import connectDB from '@/config/database';
import Property from '@/models/Property';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { getSessionUser } from '@/util/getSessionUser';

async function updateProperty(propertyId, formData) {
  await connectDB();
  const sessionUser = await getSessionUser();
  const userId = sessionUser?.userId;
  if (!userId) throw new Error('You must be logged in to update a property.');

  const existingProperty = await Property.findById(propertyId);
  if (!existingProperty) throw new Error('Property not found.');
  if (existingProperty.owner.toString() !== userId) {
    throw new Error('You are not authorized to update this property.');
  }

  const propertyData = {
    name: formData.get('name'),
    type: formData.get('type'),
    description: formData.get('description'),
    location: {
      street: formData.get('location.street'),
      city: formData.get('location.city'),
      state: formData.get('location.state'),
      zipcode: formData.get('location.zipcode'),
    },
    beds: Number(formData.get('beds')),
    baths: Number(formData.get('baths')),
    square_feet: Number(formData.get('square_feet')),
    amenities: formData.getAll('amenities'),
    rates: {
      nightly: Number(formData.get('rates.nightly')),
      weekly: Number(formData.get('rates.weekly')),
      monthly: Number(formData.get('rates.monthly')),
    },
    seller_info: {
      name: formData.get('seller_info.name'),
      email: formData.get('seller_info.email'),
      phone: formData.get('seller_info.phone'),
    },
    owner: userId,
  };

  await Property.findByIdAndUpdate(propertyId, propertyData);
  revalidatePath('/', 'layout');
  redirect(`/properties/${propertyId}`);
}

export default updateProperty;
