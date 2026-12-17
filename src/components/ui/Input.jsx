export default function Input({
  label,
  type = "text",
  placeholder,
  name,
  value,
  onChange,
  required = false,
  error,
  isValid = false,
  disabled,
  maxLength,
}) {
  return (
    <div className="flex flex-col gap-2 w-full text-left mb-4">
      {label && (
        <label className="text-xs font-black uppercase tracking-widest text-white">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        maxLength={maxLength}
        className={`w-full bg-white rounded-2xl px-5 py-4 font-bold text-black placeholder:text-gray-400 outline-none border-2 transition-all ${
          error
            ? "border-red-600 focus:border-red-600"
            : isValid
              ? "border-[#22c55e] focus:border-[#22c55e]"
              : "border-transparent focus:border-[#006bb3]"
        }`}
      />
      {error && (
        <span className="text-red-500 text-xs font-bold animate-fadeIn">
          {error}
        </span>
      )}
    </div>
  );
}
