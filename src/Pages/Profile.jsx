import React from "react";
import Collection from "../Components/Collection";
import { useSelector } from "react-redux";
import { IoHeartOutline, IoImagesOutline } from "react-icons/io5";

function Profile() {
  const loginState = useSelector((state) => state.loginFormState);
  const favouriteStore = useSelector((state) => state.favourites.favourites);
  const userIsLogin = loginState.length > 0;
  const loggedInUserName =
    userIsLogin && loginState[0]?.email
      ? loginState[0].email.split("@")[0]
      : "";
  const loggedInEmail = userIsLogin ? loginState[0]?.email : "";

  return (
    <div className="pt-16 min-h-screen">
      {/* Profile Header */}
      <div className="relative">
        {/* Background banner */}
        <div className="h-40 bg-gradient-to-r from-brand-900/60 via-purple-900/40 to-dark-800 relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `url("https://images.unsplash.com/photo-1585499831588-1b4d39e9a824?w=1200&auto=format&fit=crop&q=40")`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-dark-900/80" />
        </div>

        {/* Avatar + Info */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="relative -mt-12 flex flex-col sm:flex-row items-start sm:items-end gap-4 pb-6 border-b border-white/6">
            <div className="relative">
              <img
                src="https://images.unsplash.com/placeholder-avatars/extra-large.jpg?w=100&h=100&dpr=1&crop=faces&bg=%23fff&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
                alt="Avatar"
                className="w-20 h-20 rounded-2xl ring-4 ring-dark-900 object-cover shadow-xl"
              />
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full ring-2 ring-dark-900" />
            </div>

            <div className="flex-1">
              <h2 className="text-2xl font-bold text-white">
                @{loggedInUserName}
              </h2>
              <p className="text-sm text-slate-500 mt-0.5">{loggedInEmail}</p>
              <p className="text-sm text-slate-400 mt-2">
                Download free, beautiful high-quality photos curated by Aksify.
              </p>
            </div>

            {/* Stats */}
            <div className="flex gap-4 sm:gap-6">
              <div className="text-center">
                <div className="flex items-center gap-1.5 justify-center mb-0.5">
                  <IoHeartOutline className="text-red-400 text-sm" />
                  <span className="text-white font-bold text-lg">
                    {favouriteStore.length}
                  </span>
                </div>
                <p className="text-xs text-slate-500">Favourites</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Favourites Collection */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8">
        <div className="flex items-center gap-2 mb-6">
          <IoImagesOutline className="text-slate-400 text-lg" />
          <h3 className="text-lg font-semibold text-slate-200">Saved Images</h3>
        </div>
      </div>

      <Collection />
    </div>
  );
}

export default Profile;
