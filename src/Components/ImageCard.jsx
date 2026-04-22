import { AiOutlineHeart, AiOutlineDownload } from "react-icons/ai";
import { IoCloseOutline } from "react-icons/io5";
import { useDispatch, useSelector } from "react-redux";
import { addFavourite } from "../redux/slices/FavouriteSlice";
import toast, { Toaster } from "react-hot-toast";
import { useState } from "react";

function ImageCard({ showModal, toggleModal, imageInfo }) {
  const favouriteStore = useSelector((state) => state.favourites.favourites);
  const dispatch = useDispatch();
  const [hearted, setHearted] = useState(false);

  const handletoast = () =>
    toast("Already in your favourites!", {
      icon: "❤️",
      style: {
        background: "#1a1a27",
        color: "#f1f5f9",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: "12px",
      },
    });

  if (!showModal || !imageInfo) return null;

  const handleFavourite = (e) => {
    e.stopPropagation();
    if (favouriteStore.find((f) => f.id === imageInfo.id)) {
      handletoast();
    } else {
      setHearted(true);
      dispatch(
        addFavourite({
          imageUrl: imageInfo.urls.small,
          id: imageInfo.id,
          description: imageInfo.description,
          title: imageInfo.title,
        })
      );
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in"
      onClick={toggleModal}
    >
      <Toaster position="top-center" />
      <div
        className="relative bg-dark-800 border border-white/8 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto modal-scroll shadow-2xl animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-5 py-4 bg-dark-800/95 backdrop-blur-sm border-b border-white/6">
          <a
            href={imageInfo.user.links.html}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 group"
          >
            <img
              src={imageInfo.user.profile_image.small}
              alt={imageInfo.user.name}
              className="w-9 h-9 rounded-full ring-2 ring-brand-500/30 group-hover:ring-brand-500/60 transition-all"
            />
            <div>
              <p className="text-sm font-semibold text-white group-hover:text-brand-300 transition-colors">
                {imageInfo.user.name}
              </p>
              <p className="text-xs text-slate-500">View on Unsplash</p>
            </div>
          </a>

          <div className="flex items-center gap-2">
            <a
              href={`${imageInfo.links.download}?force=true`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-brand-600 hover:bg-brand-500 text-white text-sm font-medium rounded-xl transition-colors shadow-glow"
              onClick={(e) => e.stopPropagation()}
            >
              <AiOutlineDownload className="text-base" />
              <span className="hidden sm:inline">Download</span>
            </a>

            <button
              onClick={handleFavourite}
              className={`p-2.5 rounded-xl border transition-all duration-200 ${
                hearted
                  ? "bg-red-500/15 border-red-500/40 text-red-400"
                  : "bg-dark-700 border-white/8 text-slate-400 hover:text-red-400 hover:border-red-500/30"
              }`}
            >
              <AiOutlineHeart className={`text-xl ${hearted ? "fill-red-400" : ""}`} />
            </button>

            <button
              onClick={toggleModal}
              className="p-2.5 rounded-xl bg-dark-700 border border-white/8 text-slate-400 hover:text-white hover:bg-dark-600 transition-all"
            >
              <IoCloseOutline className="text-xl" />
            </button>
          </div>
        </div>

        {/* Image */}
        <div className="relative bg-dark-900">
          <img
            src={imageInfo.urls.regular || imageInfo.urls.small}
            alt={imageInfo.description || "Image"}
            className="w-full h-auto max-h-[60vh] object-contain"
          />
        </div>

        {/* Footer */}
        {imageInfo.description && (
          <div className="px-5 py-4 border-t border-white/6">
            <p className="text-sm text-slate-400 leading-relaxed">
              {imageInfo.description}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default ImageCard;
