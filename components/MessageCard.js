'use client';
import Link from "next/link";
import { useState } from "react";
import {toast} from 'react-toastify';
import markMessageAsRead from "@/app/actions/markMessageAsRead";
import deleteMessage from "@/app/actions/deleteMessage";
import { useGlobalContext } from "@/contexts/GlobalContext";

const MessageCard = ({message}) =>{
    const [isRead, setIsRead] = useState(message.read);
    const [isDeleted, setIsDeleted] = useState(false);
    const {setUnreadCount} = useGlobalContext();
    const handleReadClick = async () => {
        const read = await markMessageAsRead(message._id);
        setIsRead(read);
        setUnreadCount((prevCount) => (read ? prevCount - 1 : prevCount + 1));
        toast.success(`Marked as ${read ? 'read' : 'unread'}`);
    }
    const handleDeleteClick = async () => {
        const deleted = await deleteMessage(message._id);
        setIsDeleted(deleted);
        setUnreadCount((prevCount) => (isRead ? prevCount : prevCount - 1));
        toast.success('Message deleted');
    }
    if(isDeleted){
        return <p>Message deleted</p>;
    }
    return(
        <div className="relative bg-white p-4 rounded-md shadow-md border border-gray-200">
            {!isRead && <span className="absolute top-2 right-2 bg-red-500 text-white rounded-full px-2 py-1 text-xs">New</span>}
              <h2 className="text-xl mb-4">
                <span className="font-bold">Property Inquiry:</span>{' '}
                {message.property.name}
              </h2>
              <p className="text-gray-700">
                {message.body}
              </p>

              <ul className="mt-4">
                
                <li>
                  <strong>Reply Email:</strong>
                  <Link href={`mailto:${message.email}`} className="text-blue-500">{message.email}</Link>
                </li>
                <li>
                  <strong>Reply Phone:</strong>
                  <Link href={`tel:${message.phone}`} className="text-blue-500">{message.phone}</Link>
                </li>
                <li><strong>Received:</strong>{' '}
                {new Date(message.createdAt).toLocaleString()}</li>
              </ul>
              <button onClick={handleReadClick}
              className={`mt-4 mr-3 ${isRead ? 'bg-green-500' : 'bg-blue-500 text-white'} py-1 px-3 rounded-md`}>
                
                {isRead ? 'Mark as unread' : 'Mark as read'}
              </button>
              <button className="mt-4 bg-red-500 text-white py-1 px-3 rounded-md">
                Delete
              </button>
            </div>

    )
}

export default MessageCard;