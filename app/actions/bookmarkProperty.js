'use server';

import connectDB from '@/config/database';
import User from '@/models/Users';
import { revalidatePath } from 'next/cache';
import { getSessionUser } from '@/util/getSessionUser';

async function bookmarkProperty(propertyId) {
    await connectDB();
    const sessionUser = await getSessionUser();
    const userId = sessionUser?.userId;
    if (!userId) throw new Error('You must be logged in to bookmark a property.');

    // find user in the database
    const user = await User.findById(userId);
    
    // check if property is already bookmarked

    let isBookmarked = user.bookmarks.includes(propertyId);

    // add or remove bookmark
    let message;
    if(isBookmarked){
        user.bookmarks.pull(propertyId);
        message ='Bookmark is removed successfully';

    }else{
        user.bookmarks.push(propertyId);
        message = 'Bookmark is added successfully';
        isBookmarked = true;
    }
    await user.save();
    revalidatePath("/properties/saved", "page");
    return {message, isBookmarked};
}

export default bookmarkProperty;
