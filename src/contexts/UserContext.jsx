import { createContext } from "react";

export const UserContext = createContext({
  name: "Heba Hesham",
  email: "heba.hesham@example.com",
  role: "Verified Applicant",
});
