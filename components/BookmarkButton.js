'use client';
import { FaBookmark } from 'react-icons/fa';
import { useSession } from 'next-auth/react';
import bookmarkProperty from '@/app/actions/bookmarkProperty';
import {toast} from 'react-toastify';
import { useEffect, useState } from 'react';
import checkBookmarkStatus from '@/app/actions/checkBookmarkStatus';



const BookmarkButton = ({property}) => {
    const [isBookmarked, setIsBookmarked] = useState(false);
    const [loading, setLoading] = useState(false);

    const {data:session} = useSession ();
    const userId = session?.user?.id;
    const handleClick = async () => {
        if(!userId) return toast.error('You must be logged in to bookmark a property.');

        bookmarkProperty(property._id).then((res)=> {
            if(res.error) return toast.error(res.error);
            setIsBookmarked(res.isBookmarked);
            toast.success(res.message);
        })
     }
     useEffect(() =>{
        if(!userId){
            setLoading(false);
            return;
        }
        checkBookmarkStatus(property._id).then((res) =>{
            if(res.error) toast.error(res.error);
            if(res.isBookmarked) setIsBookmarked(res.isBookmarked);
            setLoading(false);
        })
     }, [property._id], userId, checkBookmarkStatus);

    if(loading) return <p className = 'text-center'>Loading...</p>
    return isBookmarked ? ( 
        
        
        <button onClick={handleClick}
        className='bg-red-600 hover:bg-red-700 text-white font-semibold w-full py-2 px-4 rounded-full flex items-center justify-center shadow-md'>
            <FaBookmark className='mr-2' />
            Remove Bookmark
        </button>
     ):(
        <button onClick={handleClick}
        className='bg-blue-600 hover:bg-blue-700 text-white font-semibold w-full py-2 px-4 rounded-full flex items-center justify-center shadow-md'>
            <FaBookmark className='mr-2' />
            Bookmark
        </button>
     );
     
}
 
export default BookmarkButton;
