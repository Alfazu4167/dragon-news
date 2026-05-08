import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { FaBookmark, FaEye, FaRegBookmark, FaShare, FaStar } from 'react-icons/fa';
import { IoShareSocialOutline } from 'react-icons/io5';

const NewsCard = ({ news }) => {
    console.log(news);
    return (
        <div className="card bg-base-100  shadow-sm">

            <div className='flex justify-between items-center p-4 bg-slate-100'>
                <div className='flex gap-2 justify-center items-center'>
                    <Image src={news.author?.img} alt={news.author?.name} width={40} height={40} className='rounded-full'/>
                    <div>
                        <h2>{news.author?.name}</h2>
                        <p className='text-xs text-gray-500'>{news.author?.published_date}</p>
                    </div>
                </div>
                <div className='flex justify-between items-center gap-1'>
                    <IoShareSocialOutline></IoShareSocialOutline>
                    <FaRegBookmark />

                </div>
            </div>


            <div className="card-body">
                <h2 className="card-title">{news.title}</h2>
                <Image src={news.image_url} alt={news.title} width={400} height={400} className='w-full' />
                <p className='line-clamp-3'>{news.details}</p>
                <Link href={`/news/${news._id}`} className='text-left text-red-500'>Read More</Link>

            </div>
            <div>
                <div className='flex justify-between items-center p-2 transform-view bg-slate-100'>
                    <p className='flex items-center gap-2'><FaStar className='text-yellow-500' /> {news.rating?.number}</p>
                    <p className='flex items-center gap-2'><FaEye></FaEye> {news.total_view}</p>
                </div>
            </div>
        </div>
    );
};

export default NewsCard;