import { getNewsByCategoryId } from "@/lib/DataFetching";
import Marquee from "react-fast-marquee";

const BreakingNews = async () => {
    const news = await getNewsByCategoryId('01')
    console.log(news);
    return (
        <div className="container mx-auto flex justify-between p-4 shadow-md">
            <h2 className="btn bg-[#d72050] text-white">Latest</h2>
            <Marquee pauseOnHover={true}>
                {news.map(n=> <p key={n._id}>{n.title}</p>)}
            </Marquee>
        </div>
    );
};

export default BreakingNews;