export default function InputField({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder = "",
  min,
  max,
  required = false,
  helperText,
  icon,
}) {
  return (
    <div className="input-group">
      <label htmlFor={name} className="input-label">
        {label} {required && <span className="required-star">*</span>}
      </label>
      <div className="input-wrapper">
        {icon && <span className="input-icon">{icon}</span>}
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          min={min}
          max={max}
          className={`form-input ${icon ? "has-icon" : ""}`}
        />
      </div>
      {helperText && <p className="input-helper">{helperText}</p>}
    </div>
  );
}
