import React from 'react'
import { useFormStore } from '../store/useFormStore';

const InputForm = ({ type, text, id, max }) => {
  const updateFormData = useFormStore((state) => state.updateFormData);
  const formData = useFormStore((state) => state.formData);
  const handleChange = (e) => {
    updateFormData({ [id]: e.target.value });
  };
  return (
    <div className="flex flex-col w-full">
      <label htmlFor={`${id}`} id="name-label" className="capitalize text-lg">
        {text}
      </label>
      <input
        type={`${type}`}
        value={`${formData[id] || ""}`}
        id={`${id}`}
        className="h-10 rounded-md border border-black px-3 outline-0"
        placeholder={`Enter your ${text}`}
        required
        min={type === "number" ? 1 : undefined}
        max={type === "number" ? max : undefined}
        onChange={handleChange}
      />
    </div>
  );
};

export default InputForm