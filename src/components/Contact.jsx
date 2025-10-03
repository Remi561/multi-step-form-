import React from 'react'
import InputForm from "./InputForm";

const Contact = () => {
  return (
    <>
      <InputForm text={"phone number"} type={"number"} id={"phone"} />
      <InputForm text={"address"} type={"text"} id={"address"} />

      <InputForm text={"zip code"} type={"number"} id={"zip"} />
    </>
  );
};

export default Contact