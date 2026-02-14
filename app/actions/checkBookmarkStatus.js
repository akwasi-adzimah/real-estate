'use server';

import connectDB from '@/config/database';
import User from '@/models/Users';
import { getSessionUser } from '@/util/getSessionUser';

async function checkBookmarkStatus(propertyId){
    await connectDB();
    const sessionUser = await getSessionUser();

    if (!sessionUser || !sessionUser.userId){
        return {error: "You must be logged in to check bookmark status."};
    }
    const {userId} = sessionUser;

    //find user in the database
    const user = await User.findById(userId);
    
    //check if the property is already bookmarked

    const isBookmarked = user.bookmarks.includes(propertyId);
    return {isBookmarked};
}

export default checkBookmarkStatus
