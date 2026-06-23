import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { BsFillExclamationDiamondFill } from "react-icons/bs";
import { ImSpinner2 } from "react-icons/im";

export default function Login() {
  /* navigate, state & handleChange*/
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [dataForm, setDataForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (evt) => {
    const { name, value } = evt.target;
    setDataForm({
      ...dataForm,
      [name]: value,
    });
  };

  /* process form */
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    axios
      .post("https://dummyjson.com/user/login", {
        username: dataForm.email,
        password: dataForm.password,
      })
      .then((response) => {
        // Jika status bukan 200, tampilkan pesan error
        if (response.status !== 200) {
          setError(response.data.message);
          return;
        }

        // Redirect ke dashboard jika login sukses
        navigate("/");
      })
      .catch((err) => {
        if (err.response) {
          setError(err.response.data.message || "An error occurred");
        } else {
          setError(err.message || "An unknown error occurred");
        }
      })
      .finally(() => {
        setLoading(false);
      });
  };

  /* error & loading status */
  const errorInfo = error ? (
    <div className="bg-red-200 mb-5 p-5 text-sm font-light text-gray-600 rounded flex items-center">
      <BsFillExclamationDiamondFill className="text-red-600 me-2 text-lg" />
      {error}
    </div>
  ) : null;

  const loadingInfo = loading ? (
    <div className="bg-gray-200 mb-5 p-5 text-sm rounded flex items-center">
      <ImSpinner2 className="me-2 animate-spin" />
      Mohon Tunggu...
    </div>
  ) : null;

  return (
  <div className="min-h-screen bg-[#080B0F] flex items-center justify-center px-6 relative overflow-hidden">

    {/* GLOW */}
    <div className="absolute -top-30 -right-30 w-100 h-100 bg-green-500/10 rounded-full blur-3xl"></div>
    <div className="absolute -bottom-25 -left-25 w-87.5 h-87.5 bg-blue-500/10 rounded-full blur-3xl"></div>

    {/* CARD */}
    <div className="relative z-10 w-full max-w-md bg-[#111519] border border-white/10 rounded-[28px] p-8 shadow-2xl">

      {/* LOGO */}
      <div className="flex items-center gap-3 justify-center mb-8">

        <div className="w-12 h-12 rounded-2xl bg-linear-to-br from-green-400 to-green-600 flex items-center justify-center text-xl">
          🍽️
        </div>

        <div>
          <h1 className="text-2xl font-extrabold text-white">
            Sedap
          </h1>

          <p className="text-xs text-gray-500">
            Modern Food Platform
          </p>
        </div>

      </div>

      {/* TITLE */}
      <div className="text-center mb-8">

        <h2 className="text-3xl font-bold text-white mb-3">
          Welcome Back 👋
        </h2>

        <p className="text-gray-500 text-sm">
          Login untuk menikmati makanan favoritmu.
        </p>

      </div>

      {/* ERROR */}
      {errorInfo}

      {/* LOADING */}
      {loadingInfo}

      {/* FORM */}
      <form onSubmit={handleSubmit}>

        {/* EMAIL */}
        <div className="mb-5">

          <label className="block text-sm font-medium text-gray-300 mb-2">
            Email Address
          </label>

          <input
            type="text"
            id="email"
            name="email"
            onChange={handleChange}
            className="w-full px-5 py-3 bg-[#0D1117] border border-white/10 rounded-2xl text-white placeholder-gray-500 outline-none focus:border-green-500 transition"
            placeholder="you@example.com"
          />

        </div>

        {/* PASSWORD */}
        <div className="mb-6">

          <label className="block text-sm font-medium text-gray-300 mb-2">
            Password
          </label>

          <input
            type="password"
            id="password"
            name="password"
            onChange={handleChange}
            className="w-full px-5 py-3 bg-[#0D1117] border border-white/10 rounded-2xl text-white placeholder-gray-500 outline-none focus:border-green-500 transition"
            placeholder="********"
          />

        </div>

        {/* BUTTON */}
        <button
          type="submit"
          className="w-full bg-linear-to-r from-green-500 to-green-600 hover:opacity-90 text-white font-bold py-3 rounded-2xl transition duration-300 shadow-lg shadow-green-500/20"
        >
          Login
        </button>

      </form>

      {/* FOOTER */}
      <div className="mt-8 text-center">

        <p className="text-gray-500 text-sm">
          Belum punya akun?
        </p>

        <button
          onClick={() => navigate("/register")}
          className="mt-2 text-green-400 hover:text-green-300 font-medium transition"
        >
          Register Sekarang
        </button>

      </div>

    </div>

  </div>
)
}
