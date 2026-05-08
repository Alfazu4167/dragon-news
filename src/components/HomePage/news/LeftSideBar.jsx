import Link from 'next/link';
import React from 'react';

const LeftSideBar = ({ categories, category_id }) => {
    console.log(category_id);

    return (
        <div>
            <h2 className="font-bold">All Categories</h2>
            <ul className="flex flex-col space-y-2 mt-5">
                {
                    categories.map(category => {
                        return <li key={category.category_id} className={`font-bold text-center ${category_id == category.category_id && "bg-pink-600"}`}>
                            <Link href={`/category/${category.category_id}`} className="p-2 block">{category.category_name}</Link>
                        </li>

                    })
                }
            </ul>
        </div>
    );
};

export default LeftSideBar;