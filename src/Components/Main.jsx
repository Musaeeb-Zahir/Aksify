import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { TbDownload } from "react-icons/tb";
import { IoHeartOutline, IoHeart } from "react-icons/io5";
import ImageCard from "./ImageCard";
import Loading from "./Loading";
import { addFavourite } from "../redux/slices/FavouriteSlice";
import toast, { Toaster } from "react-hot-toast";

function Main() {
  const favouriteStore = useSelector((state) => state.favourites.favourites);
  const dispatch = useDispatch();
  const SearchImages = useSelector((state) => state.searchSlice);
  const imageResults = SearchImages?.[0]?.results || [];
  const [showModal, setShowModal] = useState(false);
  const [imageInfo, setImageInfo] = useState(null);

  const toggleModal = () => setShowModal(!showModal);

  function handleModel(e, image) {
    e.stopPropagation();
    setShowModal(true);
    setImageInfo(image);
  }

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

  return (
    <div className="px-4 sm:px-6 pb-10 max-w-7xl mx-auto">
      <Toaster position="top-center" />

      {imageResults.length > 0 ? (
        <>
          <div className="flex items-center justify-between mb-5">
            <p className="text-sm text-slate-500">
              <span className="text-slate-300 font-semibold">
                {imageResults.length}
              </span>{" "}
              results found
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {imageResults.map((image, index) => {
              const isFav = favouriteStore.find((f) => f.id === image.id);
              return (
                <div
                  key={image.id || index}
                  className="group relative overflow-hidden rounded-2xl cursor-pointer bg-dark-700 border border-white/5 hover:border-white/10 transition-all duration-300 hover:shadow-card-hover hover:-translate-y-0.5"
                  onClick={(e) => handleModel(e, image)}
                  style={{ animationDelay: `${index * 30}ms` }}
                >
                  {/* Image */}
                  <div
                    className="relative overflow-hidden"
                    style={{ maxHeight: "300px", minHeight: "200px" }}
                  >
                    <img
                      src={image.urls.small}
                      alt={image.description || "Photo"}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      style={{ maxHeight: "300px", minHeight: "200px" }}
                    />

                    {/*Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Action Buttons */}
                    <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-200 translate-y-[-8px] group-hover:translate-y-0">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (isFav) {
                            handletoast();
                          } else {
                            dispatch(
                              addFavourite({
                                imageUrl: image.urls.small,
                                id: image.id,
                                description: image.description,
                                title: image.title,
                              }),
                            );
                          }
                        }}
                        className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm transition-all backdrop-blur-sm ${
                          isFav
                            ? "bg-red-500/80 text-white"
                            : "bg-black/50 text-white hover:bg-red-500/80"
                        }`}
                      >
                        {isFav ? <IoHeart /> : <IoHeartOutline />}
                      </button>

                      <a
                        href={image.links.download}
                        download
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="w-9 h-9 rounded-xl bg-black/50 backdrop-blur-sm flex items-center justify-center text-white hover:bg-brand-600 transition-all text-sm"
                      >
                        <TbDownload />
                      </a>
                    </div>

                    {/* Photographer info*/}
                    <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                      <a
                        href={image.user.links.html}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center gap-2 group/user"
                      >
                        <img
                          src={image.user.profile_image.small}
                          alt={image.user.name}
                          className="w-7 h-7 rounded-full ring-1 ring-white/30"
                        />
                        <span className="text-white text-sm font-medium group-hover/user:text-brand-300 transition-colors drop-shadow-lg">
                          {image.user.name}
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <div className="grid grid-cols-3">
          <Loading />
        </div>
      )}

      <ImageCard
        toggleModal={toggleModal}
        showModal={showModal}
        imageInfo={imageInfo}
      />
    </div>
  );
}

export default Main;
