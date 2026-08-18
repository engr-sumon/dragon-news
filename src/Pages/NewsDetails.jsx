import { Link, useLoaderData, useParams } from "react-router";
import Header from "../Components/Header";
import RightAside from "../Components/RightAside";
import { useEffect, useState } from "react";


const NewsDetails = () => {

   const [news, setNews]=useState({})

    const data=useLoaderData()
    const {id}=useParams()

    

    const {title, details, thumbnail_url, category_id}=news

    useEffect(()=>{

      const singleNews=data.find((singleNews=>singleNews.id==id))

      setNews(singleNews)


    },[data, id])

    return (
        <div>
          <Header></Header>
          <div className="grid grid-cols-12 w-11/12 mx-auto gap-6">
            <section  className="col-span-9">
              <h1  className="text-dark-2 font-semibold text-xl pb-4">Dragon News</h1>
                <div className="border border-dark-6 p-6">
                <img className="w-full" src={thumbnail_url} alt="" />

                  <h1 className="text-2xl text-dark-2 py-2 font-bold">{title}</h1> 
                  <p className="text-dark-3 pb-3 text-justify">{details}</p>

                <Link  to={`/category/${category_id}`} className="text-white bg-secondary py-1 px-2">All news in this category</Link>
                </div>

                
            </section>
            <aside className="col-span-3 sticky top-0 h-fit" ><RightAside></RightAside></aside>
          </div>


            
        </div>
    );
};

export default NewsDetails;


