import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import CryptoJS from "crypto-js";
import { SECRET_KEY } from "./keys/key";

function Login() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [domain, setDomain] = useState("");
  const [language, setLanguage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !password || !domain || !language) {
      alert("Please fill in all fields before logging in.");
      return;
    }

    const encryptedUsers = localStorage.getItem("users");
    const bytes = CryptoJS.AES.decrypt(encryptedUsers, SECRET_KEY());
    const users = JSON.parse(bytes.toString(CryptoJS.enc.Utf8));

    const validUser = users.find(
      (u) =>
        u.name === name &&
        u.password === password &&
        u.domain === domain &&
        u.language === language
    );

    if (validUser) {
      const encryptedUser = CryptoJS.AES.encrypt(
        JSON.stringify(validUser),
        SECRET_KEY()
      ).toString();

      sessionStorage.setItem("user", encryptedUser);
      document.cookie = `auth=${encryptedUser}; path=/`;

      console.log({ name, password, domain, language });
      navigate("/home");
    } else {
      alert("Invalid credentials!");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-8">
      <div className="flex flex-col md:flex-row bg-white rounded-xl shadow-lg max-w-4xl w-full overflow-hidden">
        <div className="hidden md:flex md:w-1/2 items-center justify-center bg-blue-100 p-8">
          <h1 className="text-2xl font-bold text-gray-800 text-center">
            Technology, More and So...
          </h1>
        </div>

        <form
          onSubmit={handleSubmit}
          className="w-full md:w-1/2 p-10 flex flex-col space-y-6"
        >
          <h1 className="text-3xl font-bold uppercase text-gray-900 mb-4 text-center">
            User-Login
          </h1>

          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-700 mb-1">
              Email or phone
            </label>
            <input
              className="border border-gray-300 rounded-sm px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your email or phone"
              required
            />
          </div>

          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              className="border border-gray-300 rounded-sm px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-700 mb-1">Domain</label>
            <select
              className="border cursor-pointer border-gray-300 rounded-sm px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              required
            >
            <option value="" className="hover: hidden">Select Domain</option>
              <option value="india">India</option>
              <option value="usa">Usa</option>
              <option value="korea">Korea</option>
              
            </select>
          </div>

          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-700 mb-1">Language</label>
            <select
              className="border cursor-pointer border-gray-300 rounded-sm px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              required
            >
              <option value="" className="hover: hidden">Select Language</option>
              <option value="TA">Tamil</option>
              <option value="EN">English</option>
              <option value="IN">Hindi</option>
            </select>
          </div>

          <p className="text-sm text-blue-600 cursor-pointer hover:underline text-right">
            Forgot Password?
          </p>

          <button
            type="submit"
            className="w-full cursor-pointer bg-blue-600 text-white font-semibold py-3 rounded-sm hover:bg-blue-700 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
