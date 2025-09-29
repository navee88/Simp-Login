import CryptoJS from "crypto-js";
import { SECRET_KEY } from "./keys/key";

export const users = () => {
const users = [
      { name: "user1@gmail.com", password: "pass123", domain: "india", language: "EN" },
      { name: "user2@gmail.com", password: "pass456", domain: "usa", language: "TA" },
      { name: "user3@gmail.com", password: "pass789", domain: "korea", language: "IN" },
      { name: "user4@gmail.com", password: "pass222", domain: "india", language: "TA" },
      { name: "user5@gmail.com", password: "pass333", domain: "korea", language: "EN" },
    ];

    const encrypted = CryptoJS.AES.encrypt(
      JSON.stringify(users),
      SECRET_KEY()
    ).toString();

    localStorage.setItem("users", encrypted);
}
