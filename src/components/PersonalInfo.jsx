import React from 'react'
import InputForm from "./InputForm";

const PersonalInfo = () => {
  return (
    <>
      <section className="flex items-center gap-2 flex-col md:flex-row justify-between">
        <InputForm text={"first name"} type={"text"} id={"firstName"} />
        <InputForm text={"last name"} type={"text"} id={"lastName"} />
      </section>
      <InputForm text={"email"} type={"email"} id={"email"} />
    </>
  );
};

export default PersonalInfo