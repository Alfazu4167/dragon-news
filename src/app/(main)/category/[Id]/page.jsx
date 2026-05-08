import LeftSideBar from '@/components/HomePage/news/LeftSideBar';
import NewsCard from '@/components/HomePage/news/NewsCard';
import RightSideBar from '@/components/HomePage/news/RightSideBar';
import { getCategories, getNewsByCategoryId } from '@/lib/DataFetching';
import React from 'react';

const NewsCategoryPage = async ({ params }) => {

    const { Id } = await params;

    console.log(Id);

    const categories = await getCategories();
    const news = await getNewsByCategoryId(Id);

    return (
        <div className="container mx-auto grid grid-cols-12 gap-4 mt-6">
            <div className="col-span-3">
                <LeftSideBar
                    categories={categories}
                    category_id={Id}
                />
            </div>

            <div className="col-span-6 ">
                <h2 className='font-bold mb-5'>News by Category</h2>

                <div className='space-y-3'>
                    {
                        news.map(n => (
                            <NewsCard news={n} key={n._id}></NewsCard>
                        ))
                    }
                </div>
            </div>

            <div className="col-span-3">
                <RightSideBar />
            </div>
        </div>
    );
};

export default NewsCategoryPage;