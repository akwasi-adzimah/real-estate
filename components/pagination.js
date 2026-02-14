import Link from "next/link";
const Pagination = ({page, pageSize, totalItems}) =>{
    const totalPages = Math.ceil(totalItems / pageSize);

    return (
        <section className='container mx-auto flex justify-center items-center my-8 text-gray-800'>

            {
                page > 1 ? (
                    <Link className='mr-2 px-3 py-1 border border-gray-400 rounded text-gray-800 hover:bg-gray-100' href={`/properties?page=${page - 1}`}>
                        Previous
                    </Link>
                ): null
            }
            {
                page < totalPages ? (
            <Link className='ml-2 px-3 py-1 border border-gray-400 rounded text-gray-800 hover:bg-gray-100' href={`/properties?page=${page + 1}`}>
                Next
            </Link>
            ): null 
            }
            
                
            <span className='mx-2 font-semibold'>Page {page} of {totalPages}</span>
        </section>
    )
}

export default Pagination
