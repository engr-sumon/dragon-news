import { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router";
import NewsCard from "./NewsCard";

const CategoryNews = () => {
  const data = useLoaderData();
  const { id } = useParams();

  const [catNews, setCatNews] = useState([]);

  useEffect(() => {
    if (id == "0") {        
      setCatNews(data);
    } 
    else if (id == "1") {
      const filterNews = data.filter(
        (news) => news.others.is_today_pick == true
      );

      setCatNews(filterNews);
    } 
    else {
      const filterNews = data.filter(
        (news) => news.category_id == id
      );

      setCatNews(filterNews);
    }
  }, [data, id]);

  return (
    <div>
        <h2 className="text-2xl font-bold text-gray-800 leading-relaxed mb-5">Total <span className="text-secondary"> {catNews.length} </span> news found</h2>

        <div className="grid grid-cols-1 gap-4" >
            {catNews.map((news)=><NewsCard key={news.id} news={news}></NewsCard>)
            }
        </div>
      
    </div>
  );
};

export default CategoryNews;