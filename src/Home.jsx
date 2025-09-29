import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import CryptoJS from "crypto-js";
import { SECRET_KEY } from "./keys/key";

function Home() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(()=>{
    let encryptedUser = sessionStorage.getItem("user");

     if (!encryptedUser) {
      const cookieUser = document.cookie.split("; ").find((row) => row.startsWith("auth="));
      if (cookieUser) {
        encryptedUser = cookieUser.split("=")[1];
      }
    }

    if(encryptedUser){
        const bytes = CryptoJS.AES.decrypt(encryptedUser, SECRET_KEY());
        const decrypted = JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
        setUser(decrypted)
    }
    else{
        sessionStorage.removeItem("user")
        navigate('/')
    }

  },[navigate])

  const handleLogout=()=>{
    document.cookie ="auth=;expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;"
    sessionStorage.removeItem("user");
    navigate('/')
  }

  return (
    <>
    <div className="flex items-center justify-center min-h-screen font-sans p-8">
      {user ? (
         <div className="rounded-lg shadow-[50px] p-4 bg-blue-100/50">
          <h1 className="text-2xl font-sans mb-4">{user.name}</h1>
          <p className="mb-2"><span className="bg-green-500 rounded-sm px-2">Domain</span>  : {user.domain}</p>
          <p><span className="bg-green-500 rounded-sm px-2">Language</span> : {user.language}</p>

          <div >
            <button
            onClick={handleLogout}
            className="mt-4 bg-red-400 text-white px-3 py-1 rounded text-left border-0 cursor-pointer outline-none"
          >
            Logout
          </button>
            </div>
         </div>
      ) : (
        <p>Loading...</p>
      )}
    </div>
    </>
  );
}

export default Home;
