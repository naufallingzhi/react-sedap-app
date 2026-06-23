import { useNavigate } from "react-router-dom";

export default function Register() {

  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#080B0F] flex items-center justify-center px-6 relative overflow-hidden">

      {/* GLOW */}
      <div className="absolute -top-30 -left-30 w-100 h-100 bg-green-500/10 rounded-full blur-3xl"></div>

      <div className="absolute -bottom-30 -right-30 w-87.5 h-87.5 bg-blue-500/10 rounded-full blur-3xl"></div>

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
            Create Account ✨
          </h2>

          <p className="text-gray-500 text-sm">
            Daftar dan mulai pesan makanan favoritmu.
          </p>

        </div>

        {/* FORM */}
        <form>

          {/* EMAIL */}
          <div className="mb-5">

            <label className="block text-sm font-medium text-gray-300 mb-2">
              Email Address
            </label>

            <input
              type="email"
              className="w-full px-5 py-3 bg-[#0D1117] border border-white/10 rounded-2xl text-white placeholder-gray-500 outline-none focus:border-green-500 transition"
              placeholder="you@example.com"
            />

          </div>

          {/* PASSWORD */}
          <div className="mb-5">

            <label className="block text-sm font-medium text-gray-300 mb-2">
              Password
            </label>

            <input
              type="password"
              className="w-full px-5 py-3 bg-[#0D1117] border border-white/10 rounded-2xl text-white placeholder-gray-500 outline-none focus:border-green-500 transition"
              placeholder="********"
            />

          </div>

          {/* CONFIRM */}
          <div className="mb-6">

            <label className="block text-sm font-medium text-gray-300 mb-2">
              Confirm Password
            </label>

            <input
              type="password"
              className="w-full px-5 py-3 bg-[#0D1117] border border-white/10 rounded-2xl text-white placeholder-gray-500 outline-none focus:border-green-500 transition"
              placeholder="********"
            />

          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className="w-full bg-linear-to-r from-green-500 to-green-600 hover:opacity-90 text-white font-bold py-3 rounded-2xl transition duration-300 shadow-lg shadow-green-500/20"
          >
            Register
          </button>

        </form>

        {/* FOOTER */}
        <div className="mt-8 text-center">

          <p className="text-gray-500 text-sm">
            Sudah punya akun?
          </p>

          <button
            onClick={() => navigate("/login")}
            className="mt-2 text-green-400 hover:text-green-300 font-medium transition"
          >
            Login Sekarang
          </button>

        </div>

      </div>

    </div>
  )
}