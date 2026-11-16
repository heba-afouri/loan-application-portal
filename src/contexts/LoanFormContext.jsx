import { createContext } from "react";

export const LoanFormContext = createContext({
  formData: {
    name: "",
    phoneNumber: "",
    age: "",
    isEmployee: false,
    salary: "$500 - $2,000",
  },
  errors: {},
  handleChange: () => {},
});
