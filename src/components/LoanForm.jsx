import { useState, useContext } from "react";
import { UserContext } from "../contexts/UserContext";
import InputField from "./InputField";
import Modal from "./Modal";

export default function LoanForm() {
  const user = useContext(UserContext);

  const [formData, setFormData] = useState({
    name: user.name || "",
    phoneNumber: "",
    age: "",
    isEmployee: false,
    salary: "$500 - $2,000",
  });

  const [errorMessage, setErrorMessage] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  function handleInputChange(e) {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function handleFormSubmit(event) {
    event.preventDefault();
    const { name, age, phoneNumber } = formData;
    setErrorMessage(null);

    const cleanPhone = phoneNumber.replace(/[\s-]/g, "");
    const numericAge = Number(age);

    if (!name.trim() || name.trim().length < 2) {
      setErrorMessage("Please enter a valid applicant name (at least 2 letters).");
      setIsSuccess(false);
      setShowModal(true);
      return;
    }

    if (isNaN(numericAge) || numericAge < 18 || numericAge > 100) {
      setErrorMessage("Age must be a valid number between 18 and 100.");
      setIsSuccess(false);
      setShowModal(true);
      return;
    }

    if (!/^\d{10,12}$/.test(cleanPhone)) {
      setErrorMessage("Phone number must contain between 10 and 12 digits.");
      setIsSuccess(false);
      setShowModal(true);
      return;
    }

    // If all validation passes:
    setIsSuccess(true);
    setErrorMessage(null);
    setShowModal(true);
  }

  function handleReset() {
    setFormData({
      name: user.name || "",
      phoneNumber: "",
      age: "",
      isEmployee: false,
      salary: "$500 - $2,000",
    });
  }

  const isFormIncomplete =
    !formData.name.trim() ||
    !formData.phoneNumber.trim() ||
    !formData.age.toString().trim();

  return (
    <div className="form-card-wrapper">
      <div className="form-card">
        <div className="form-header">
          <div className="badge-pill">Financing & Credit</div>
          <h2 className="form-title">Loan Request Application</h2>
          <p className="form-subtitle">
            Submit your personal details to check eligibility and receive an instant preliminary quote.
          </p>
        </div>

        <form onSubmit={handleFormSubmit} className="loan-form" noValidate>
          <InputField
            label="Full Name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="e.g. Heba Hesham"
            required
            helperText="As it appears on your official government ID."
            icon={
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            }
          />

          <InputField
            label="Phone Number"
            name="phoneNumber"
            type="tel"
            value={formData.phoneNumber}
            onChange={handleInputChange}
            placeholder="e.g. 0501234567"
            required
            helperText="Must be 10 to 12 digits."
            icon={
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            }
          />

          <InputField
            label="Applicant Age"
            name="age"
            type="number"
            value={formData.age}
            onChange={handleInputChange}
            placeholder="e.g. 25"
            min="18"
            max="100"
            required
            helperText="Applicant must be between 18 and 100 years old."
            icon={
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
            }
          />

          <div className="checkbox-group">
            <label className="checkbox-container">
              <input
                type="checkbox"
                name="isEmployee"
                checked={formData.isEmployee}
                onChange={handleInputChange}
              />
              <span className="checkbox-custom"></span>
              <div className="checkbox-text">
                <span className="checkbox-label">Are you currently employed?</span>
                <span className="checkbox-sub">Proof of employment may be requested upon approval.</span>
              </div>
            </label>
          </div>

          <div className="input-group">
            <label htmlFor="salary" className="input-label">
              Monthly Salary Range
            </label>
            <div className="select-wrapper">
              <select
                id="salary"
                name="salary"
                value={formData.salary}
                onChange={handleInputChange}
                className="form-select"
              >
                <option value="Less than $500">Less than $500</option>
                <option value="$500 - $2,000">$500 - $2,000</option>
                <option value="$2,000 - $5,000">$2,000 - $5,000</option>
                <option value="More than $5,000">More than $5,000</option>
              </select>
              <div className="select-arrow">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </div>
            </div>
          </div>

          <div className="form-actions">
            <button
              type="submit"
              className={`submit-btn ${isFormIncomplete ? "disabled" : ""}`}
              disabled={isFormIncomplete}
            >
              <span className="btn-content">
                <span>Submit Loan Request</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </span>
            </button>

            {!isFormIncomplete && (
              <button type="button" onClick={handleReset} className="reset-btn">
                Clear Form
              </button>
            )}
          </div>

          {isFormIncomplete && (
            <p className="validation-notice">
              Please complete all required fields (*) to enable submission.
            </p>
          )}
        </form>
      </div>

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        isSuccess={isSuccess}
        message={
          isSuccess
            ? "Your loan request has been successfully submitted and is now under preliminary review."
            : errorMessage
        }
        summaryData={isSuccess ? formData : null}
      />
    </div>
  );
}
