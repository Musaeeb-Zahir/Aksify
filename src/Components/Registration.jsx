import React, { useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setUser } from "../redux/slices/registerFormSlice";
import { RiImageAiLine } from "react-icons/ri";
import {
  IoEyeOutline,
  IoEyeOffOutline,
  IoCheckmarkCircle,
} from "react-icons/io5";

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [success, setSuccess] = useState(false);
  const username = useRef();
  const userEmail = useRef();
  const userPassword = useRef();

  const handlesubmit = (e) => {
    e.preventDefault();
    dispatch(
      setUser({
        username: username.current.value,
        userEmail: userEmail.current.value,
        userPassword: userPassword.current.value,
      }),
    );
    setSuccess(true);
    setTimeout(() => {
      navigate("/login");
    }, 1500);
    username.current.value = "";
    userEmail.current.value = "";
    userPassword.current.value = "";
  };

  return (
    <div className="min-h-screen bg-dark-900 flex">
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-dark-800 via-purple-900/30 to-dark-900 items-center justify-center p-12">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url("https://images.unsplash.com/photo-1415356838286-df6fd593e8b3?w=800&auto=format&fit=crop&q=60")`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-dark-900/80 via-purple-900/40 to-dark-900/90" />

        <div className="relative z-10 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-brand-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-glow-lg">
              <RiImageAiLine className="text-white text-2xl" />
            </div>
            <span className="font-display text-4xl font-bold text-gradient">
              Aksify
            </span>
          </div>
          <p className="text-slate-400 text-lg max-w-xs leading-relaxed">
            Join thousands of creatives discovering world-class photography
          </p>
          <div className="mt-8 flex flex-col gap-3 text-left">
            {[
              "✨ Free to join, forever",
              "🌍 Millions of curated images",
              "💾 Save & organise favourites",
            ].map((feat) => (
              <div
                key={feat}
                className="flex items-center gap-3 text-sm text-slate-400 bg-white/5 rounded-xl px-4 py-3"
              >
                {feat}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-sm">
          <div className="flex items-center gap-2.5 mb-8 lg:hidden">
            <div className="w-9 h-9 bg-gradient-to-br from-brand-500 to-purple-500 rounded-xl flex items-center justify-center">
              <RiImageAiLine className="text-white text-lg" />
            </div>
            <span className="font-display text-2xl font-bold text-gradient">
              Aksify
            </span>
          </div>

          <h2 className="text-3xl font-bold text-white mb-2">Create account</h2>
          <p className="text-slate-500 mb-8">Start your visual journey today</p>

          {success ? (
            <div className="flex flex-col items-center gap-3 py-10 animate-scale-in">
              <div className="w-16 h-16 bg-green-500/15 border border-green-500/30 rounded-2xl flex items-center justify-center">
                <IoCheckmarkCircle className="text-green-400 text-3xl" />
              </div>
              <p className="text-white font-semibold text-lg">
                Account created!
              </p>
              <p className="text-slate-500 text-sm">Redirecting to login...</p>
            </div>
          ) : (
            <form onSubmit={handlesubmit} className="flex flex-col gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">
                  Username
                </label>
                <input
                  required
                  ref={username}
                  type="text"
                  autoComplete=""
                  placeholder="Choose a username"
                  className="w-full bg-dark-700 border border-white/8 text-slate-200 rounded-xl px-4 py-3 text-sm placeholder-slate-600 focus:outline-none focus:border-brand-500/60 focus:bg-dark-600 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">
                  Email address
                </label>
                <input
                  required
                  type="email"
                  ref={userEmail}
                  placeholder="you@example.com"
                  className="w-full bg-dark-700 border border-white/8 text-slate-200 rounded-xl px-4 py-3 text-sm placeholder-slate-600 focus:outline-none focus:border-brand-500/60 focus:bg-dark-600 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    required
                    ref={userPassword}
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Create a strong password"
                    className="w-full bg-dark-700 border border-white/8 text-slate-200 rounded-xl px-4 py-3 pr-11 text-sm placeholder-slate-600 focus:outline-none focus:border-brand-500/60 focus:bg-dark-600 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                  >
                    {showPassword ? (
                      <IoEyeOffOutline className="text-lg" />
                    ) : (
                      <IoEyeOutline className="text-lg" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="mt-2 w-full bg-brand-600 hover:bg-brand-500 text-white font-semibold py-3 rounded-xl transition-all duration-200 shadow-glow hover:shadow-glow-lg"
              >
                Create Account
              </button>
            </form>
          )}

          <p className="mt-6 text-center text-sm text-slate-500">
            Already have an account?{" "}
            <button
              onClick={() => navigate("/login")}
              className="text-brand-400 hover:text-brand-300 font-medium transition-colors"
            >
              Sign in
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
