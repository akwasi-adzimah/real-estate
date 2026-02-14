'use server';

import connectDB from "@/config/database";
import Message from "@/models/Message";
import { revalidatePath } from "next/cache";
import { getSessionUser } from "@/util/getSessionUser";

const deleteMessage = async (messageId) => {
    await connectDB();
    const sessionUser = await getSessionUser();

    if(!sessionUser || !sessionUser.userId){
        throw new Error('You must be logged in to delete a message.');
    }

    const {userId} = sessionUser;

    const message = await Message.findById(messageId);

    if(!message){
        throw new Error('Message not found.');
    }

    if(!message.recipient.toString() !== userId){
        throw new Response(null, {status: 401, statusText: 'Unauthorized'}); 
    }

    await message.deleteOne();

    revalidatePath("/messages", "page");

    await message.deleteOne();
    
}

export default deleteMessage