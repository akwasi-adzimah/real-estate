'use server';
import connectDB from "@/config/database";
import Message from "@/models/Message";
import { revalidatePath } from "next/cache";
import { getSessionUser } from "@/util/getSessionUser";

const addMessage = async (previousState, formData) => {
    await connectDB();
    const sessionUser = await getSessionUser();
    if(!sessionUser || !sessionUser.userId){
        throw new Error('You must be logged in to add a message.');
    }

    const {userId} = sessionUser;

    const recipient = formData.get('recipient');

    if (userId === recipient){
        throw new Error('You cannot send a message to yourself.');
    }

    const newMessage = new Message({
        sender: userId, 
        recipient,
        property: formData.get('property'),
        name: formData.get('name'),
        phone: formData.get('phone'),
        email: formData.get('email'),
        body: formData.get('message'),
    });

    await newMessage.save();

    revalidatePath("/messages", "page");

    return {submitted: true};

}
export default addMessage;
