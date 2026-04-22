import React, { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setLoginUser } from "../redux/slices/loginFormSlice";
import { RiImageAiLine } from "react-icons/ri";
import { IoEyeOutline, IoEyeOffOutline } from "react-icons/io5";

const Login = () => {
  const dispatch = useDispatch();
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const RegisteredStore = useSelector((state) => state.registerFormState);
  const email = useRef();
  const password = useRef();

  function handleOnSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      const userFound = RegisteredStore.find(
        (items) =>
          items.userEmail === email.current.value &&
          items.userPassword === password.current.value,
      );
      if (userFound) {
        dispatch(
          setLoginUser({
            email: email.current.value,
            password: password.current.value,
          }),
        );
      } else {
        setError("Invalid email or password. Please try again.");
        setTimeout(() => setError(""), 3000);
      }
      setLoading(false);
    }, 600);
  }

  return (
    <div className="min-h-screen bg-dark-900 flex">
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-dark-800 via-brand-900/40 to-dark-900 items-center justify-center p-12">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url("https://images.unsplash.com/photo-1483982258113-b72862e6cff6?w=800&auto=format&fit=crop&q=60")`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-dark-900/80 via-brand-900/50 to-dark-900/90" />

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
            Discover and download millions of stunning, royalty-free images
          </p>
          <div className="mt-8 flex flex-col gap-3 text-left">
            {[
              "🔍 Search from Unsplash's vast library",
              "❤️ Save your favourite images",
              "⬇️ Download in high quality",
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

      {/* Right panel*/}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-sm">
          {/* Mobile logo */}
          <div className="flex items-center gap-2.5 mb-8 lg:hidden">
            <div className="w-9 h-9 bg-gradient-to-br from-brand-500 to-purple-500 rounded-xl flex items-center justify-center">
              <RiImageAiLine className="text-white text-lg" />
            </div>
            <span className="font-display text-2xl font-bold text-gradient">
              Aksify
            </span>
          </div>

          <h2 className="text-3xl font-bold text-white mb-2">Welcome back</h2>
          <p className="text-slate-500 mb-8">Sign in to your account</p>

          <form onSubmit={handleOnSubmit} className="flex flex-col gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">
                Email address
              </label>
              <input
                ref={email}
                type="email"
                autoComplete="email"
                required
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
                  ref={password}
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  placeholder="••••••••"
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

            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-xl px-4 py-3 animate-slide-down">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full bg-brand-600 hover:bg-brand-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition-all duration-200 shadow-glow hover:shadow-glow-lg flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Signing in...
                </>
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            Don't have an account?{" "}
            <button
              onClick={() => navigate("/registration")}
              className="text-brand-400 hover:text-brand-300 font-medium transition-colors"
            >
              Create account
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
