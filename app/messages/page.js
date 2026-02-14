import connectDB from "@/config/database";
import Message from "@/models/Message";
import { getSessionUser } from "@/util/getSessionUser";
import Property from "@/models/Property"; 
import MessageCard from "@/components/MessageCard";
const MessagesPage = async()=> {
    
    await connectDB();
    const sessionUser = await getSessionUser();
    const {userId} = sessionUser;

    const readMessages = await Message.find({recipient: userId,read: true})
    .sort({createdAt: -1}) // sort read messages in asc order
    .populate('sender', 'username')
    .populate('property', 'name')
    .lean();

    const unreadMessages = await Message.find({recipient: userId,read: false})
    .sort({createdAt: -1}) // sort read messages in asc order
    .populate('sender', 'username')
    .populate('property', 'name')
    .lean();

    const messages = [...readMessages, ...unreadMessages].map((messageDoc) => ({
        ...messageDoc,
        _id: messageDoc._id?.toString(),
        sender: messageDoc.sender?._id?.toString?.() || messageDoc.sender?.toString?.(),
        recipient: messageDoc.recipient?._id?.toString?.() || messageDoc.recipient?.toString?.(),
        property: messageDoc.property?._id?.toString?.() || messageDoc.property?.toString?.(),
        createdAt: messageDoc.createdAt?.toISOString?.(),
        updatedAt: messageDoc.updatedAt?.toISOString?.(),
    }));


    return (
        <section className='bg-blue-50'>
            <div className='container m-auto py-24 max-w-6xl'>
                <h1 className='text-3xl font-bold mb-4 text-gray-500'>Your Messages</h1>

                <div className='space-y-4 text-gray-600'>
                    {messages.length === 0 ?(
                        <p>You have no messages.</p>
                    ): (
                        messages.map((message) => <MessageCard key={message._id} message = {message}/>)
                    )}
                </div>
            </div>
        </section>
    )
}

export default MessagesPage
