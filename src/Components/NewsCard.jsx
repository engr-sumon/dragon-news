import {
  FaEye,
  FaStar,
  FaRegBookmark,
  FaShareAlt,
} from "react-icons/fa";
import { Link } from "react-router";

const NewsCard = ({ news }) => {
  const {
    title,
    thumbnail_url,
    details,
    tags,
    rating,
    total_view,
    author,
    id
  } = news;

  // Author published date
  const date = author?.published_date
    ? new Date(author.published_date).toLocaleDateString("en-CA")
    : "";

  return (
    <div className="border border-gray-200 rounded-md bg-white overflow-hidden">

      {/* ================= Author Section ================= */}
      <div className="flex items-center justify-between bg-gray-100 px-5 py-4 border-b border-gray-200">

        {/* Author Info */}
        <div className="flex items-center gap-4">

          {/* Author Image */}
          <div className="w-12 h-12 rounded-full bg-gray-200 overflow-hidden">
            <img
              src={author?.img}
              alt={author?.name || "Author"}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Author Name + Date */}
          <div>
            <h3 className="font-bold text-gray-700 text-lg">
              {author?.name}
            </h3>

            <p className="text-gray-500 text-sm">
              {date}
            </p>
          </div>

        </div>

        {/* Bookmark + Share */}
        <div className="flex items-center gap-5 text-gray-500 text-xl">

          <button
            className="hover:text-gray-800 transition"
            title="Bookmark"
          >
            <FaRegBookmark />
          </button>

          <button
            className="hover:text-gray-800 transition"
            title="Share"
          >
            <FaShareAlt />
          </button>

        </div>

      </div>


      {/* ================= Main Content ================= */}
      <div className="p-5">

        {/* Title */}
        <h2 className="text-2xl font-bold text-gray-700 leading-relaxed mb-5">
          {title}
        </h2>


        {/* News Image */}
        <div className="w-full h-[250] overflow-hidden rounded-md">
          <img
            src={thumbnail_url}
            alt={title}
            className="w-full h-full object-cover"
          />
        </div>


        {/* ================= News Details ================= */}
        <div className="mt-7">

          {/* Date + Tags */}
          <p className="text-gray-600 text-lg leading-7">
            {date} | Tag Cloud Tags:{" "}
            {tags?.join(", ")}
          </p>


          {/* Description */}
          <p className="text-gray-500 text-lg leading-7 line-clamp-2 mt-1">
            {details}
          </p>


          {/* Read More */}
          <Link to={`/newsdetails/${id}`} className="text-orange-500 font-semibold text-lg mt-1 hover:underline">
            Read More
          </Link>
          

        </div>


        {/* ================= Bottom Section ================= */}
        <div className="border-t border-gray-200 mt-5 pt-5 flex items-center justify-between">


          {/* Rating */}
          <div className="flex items-center gap-1">

            {[1, 2, 3, 4, 5].map((star) => (
              <FaStar
                key={star}
                className={
                  star <= (rating?.number || 0)
                    ? "text-orange-400"
                    : "text-gray-300"
                }
              />
            ))}

            <span className="text-gray-500 ml-2 text-lg">
              {rating?.number || 0}
            </span>

          </div>


          {/* Views */}
          <div className="flex items-center gap-2 text-gray-500">

            <FaEye className="text-xl" />

            <span className="text-lg">
              {total_view || 0}
            </span>

          </div>

        </div>

      </div>

    </div>
  );
};

export default NewsCard;