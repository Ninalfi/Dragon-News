import { CiBookmark } from "react-icons/ci";
import { FaStar, FaEye, FaShareAlt } from "react-icons/fa";

const NewsCard = ({ news }) => {
  const {
    title,
    author,
    thumbnail_url,
    details,
    rating,
    total_view,
    tags,
  } = news;

  return (
    <div className="card bg-base-100 ">
      {/* Header */}
      <div className="flex justify-between items-center px-4 pt-4 bg-base-200">
        <div className="flex items-center gap-3">
          <img
            src={author.img}
            alt={author.name}
            className="w-10 h-10 rounded-full"
          />
          <div>
            <h2 className="font-semibold text-sm">{author.name}</h2>
            <p className="text-xs text-gray-500">
              {new Date(author.published_date).toLocaleDateString()}
            </p>
          </div>
        </div>

        <button className="btn btn-ghost btn-sm text-gray-500 hover:text-blue-600">
          <CiBookmark size={22} />
          <FaShareAlt size={18} />
        </button>
      </div>

      {/* Title */}
      <div className="px-4 pt-3">
        <h3 className="text-lg font-semibold leading-snug">{title}</h3>
      </div>

      {/* Thumbnail */}
      <figure className="px-4 pt-3">
        <img
          src={thumbnail_url}
          alt="news"
          className="rounded-xl w-full object-cover"
        />
      </figure>

      {/* Details */}
      <div className="px-4 py-3 text-sm text-gray-600">
        {details.length > 180 ? (
          <>
            {details.slice(0, 180)}...
            <span className="text-blue-500 cursor-pointer"> Read More</span>
          </>
        ) : (
          details
        )}
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center px-4 pb-4 pt-1 border-t border-gray-200">
        <div className="flex items-center gap-1 text-orange-500">
          {[...Array(rating.number)].map((_, i) => (
            <FaStar key={i} />
          ))}
          <span className="text-gray-700 font-medium ml-1">
            {rating.number.toFixed(1)}
          </span>
        </div>

        <div className="flex items-center text-gray-500 gap-1">
          <FaEye />
          <span>{total_view}</span>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;

