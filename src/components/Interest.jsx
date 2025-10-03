import React from "react";
import {
  FaGamepad,
  FaMusic,
  FaBook,
  FaLaptopCode,
  FaFilm,
  FaDumbbell,
  FaPlaneArrival,
} from "react-icons/fa";
import { useFormStore } from "../store/useFormStore";

const Interest = () => {
  const interests = [
    { id: 1, name: "Video Games", icon: <FaGamepad /> },
    { id: 2, name: "Lifestyle", icon: "🏋️" },
    { id: 3, name: "Music", icon: <FaMusic /> },
    { id: 4, name: "Movies", icon: <FaFilm /> },
    { id: 5, name: "Travel", icon: <FaPlaneArrival /> },
    { id: 6, name: "Tech", icon: <FaLaptopCode /> },
    { id: 7, name: "Books", icon: <FaBook /> },
    { id: 8, name: "Food", icon: "🍳" },
  ];
  const { formData, updateFormData } = useFormStore();
  console.log(formData);
  return (
    <div className="grid grid-cols-2 gap-3">
      <span>{formData.interests.length}/3</span>
      <p>You can only select 3 interests</p>
      {interests.map((interest) => (
        <div
          className="max-w-lg w-full h-lg px-2 rounded-md bg-slate-600 text-white flex flex-col gap-2 items-baseline py-1"
          key={interest.id}
        >
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              disabled={
                formData.interests.length >= 3 &&
                !formData.interests.includes(interest.name)
              }
              name="interest"
              checked={formData.interests.includes(interest.name)}
              id={interest.name}
              className="hidden peer"
              onChange={(e) => {
                const { checked } = e.target;
                if (checked) {
                  updateFormData({
                    interests: [...formData.interests, interest.name],
                  });
                } else {
                  updateFormData({
                    interests: formData.interests.filter(
                      (i) => i !== interest.name,
                    ),
                  });
                }
              }}
            />
            <span className="bg-white w-5 h-5 rounded-full flex items-center justify-center peer-checked:bg-blue-500"></span>
          </label>
          <span className="text-2xl text-white">{interest.icon}</span>
          <p className="text-xl">{interest.name}</p>
        </div>
      ))}
    </div>
  );
};

export default Interest;
