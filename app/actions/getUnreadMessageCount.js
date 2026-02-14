'use server';

import connectDB from '@/config/database';
import Message from '@/models/Message';
import { getSessionUser } from '@/util/getSessionUser';

const getUnreadMessageCount = async () => {
    await connectDB();

    const sessionUser = await getSessionUser();

    if(!sessionUser || !sessionUser.user){
        return {error: "You must be logged in to get unread message count."};
    }
    const {userId} = sessionUser.user;

    const count = await Message.countDocuments({ 
        recipient: userId, read: false });
    return ( {count} );
}
 
export default getUnreadMessageCount;