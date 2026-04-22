import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { MdOutlineDeleteOutline } from "react-icons/md";
import { IoHeartOutline } from "react-icons/io5";
import { removeFavourite } from "../redux/slices/FavouriteSlice";

function Collection() {
  const [removingId, setRemovingId] = useState(null);
  const dispatch = useDispatch();
  const favouriteStore = useSelector((state) => state.favourites.favourites);

  const handleRemove = (id) => {
    setRemovingId(id);
    setTimeout(() => {
      dispatch(removeFavourite(id));
      setRemovingId(null);
    }, 400);
  };

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 pb-12">
      {/* Section Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="flex items-center gap-2.5 px-4 py-2.5 bg-red-500/10 border border-red-500/20 rounded-xl">
          <IoHeartOutline className="text-red-400 text-lg" />
          <span className="text-red-300 font-semibold text-sm">
            Favourites
          </span>
          <span className="bg-red-500/20 text-red-300 text-xs font-bold px-2 py-0.5 rounded-full">
            {favouriteStore.length}
          </span>
        </div>
      </div>

      {favouriteStore.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-16 h-16 bg-dark-700 rounded-2xl flex items-center justify-center mb-4 text-2xl">
            🤍
          </div>
          <h3 className="text-slate-400 font-medium mb-2">No favourites yet</h3>
          <p className="text-slate-600 text-sm">
            Start exploring and save images you love
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {favouriteStore.map((image, index) => (
            <div
              key={image.id || index}
              className={`flex items-start gap-5 p-4 bg-dark-800 border border-white/6 rounded-2xl hover:border-white/10 transition-all duration-300 group ${
                removingId === image.id
                  ? "opacity-0 scale-95 -translate-x-4"
                  : "opacity-100 scale-100"
              }`}
              style={{ transition: "opacity 0.4s ease, transform 0.4s ease" }}
            >
              {/* Image */}
              <div className="shrink-0 w-28 h-24 rounded-xl overflow-hidden bg-dark-700">
                <img
                  src={image.imageUrl}
                  alt={image.title || "Favourite"}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-semibold text-slate-200 mb-1.5 truncate">
                  {image.title || "Untitled Image"}
                </h4>
                <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                  {image.description
                    ? image.description.split(".")[0]
                    : "No description available"}
                </p>
              </div>

              {/* Remove Button */}
              <button
                onClick={() => handleRemove(image.id)}
                className="shrink-0 p-2.5 rounded-xl text-slate-600 hover:text-red-400 hover:bg-red-500/10 border border-transparent hover:border-red-500/20 transition-all duration-200"
                title="Remove from favourites"
              >
                <MdOutlineDeleteOutline className="text-xl" />
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Collection;
