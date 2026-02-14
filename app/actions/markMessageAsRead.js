'use server';

import connectDB from "@/config/database";
import Message from "@/models/Message";
import { revalidatePath } from "next/cache";
import { getSessionUser } from "@/util/getSessionUser";


const markMessageAsRead = async (messageId) => {
    await connectDB();

    const sessionUser = await getSessionUser();

    if(!sessionUser || !sessionUser.userId){
        throw new Error('You must be logged in to mark a message as read.');
    }

    const {userId} = sessionUser;

    const message = await Message.findById(messageId);

    if(!message){
        throw new Error('Message not found.');
    }    

    if(message.recipient.toString() !== userId){
        throw new Response(null, {status: 401, statusText: 'Unauthorized'}); 
    }

    message.read = !message.read;
    await message.save();

    revalidatePath("/messages", "page");
    return message.read;



}

export default markMessageAsRead;