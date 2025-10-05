import React from 'react'
import InputForm from "./InputForm";

const Contact = () => {
  return (
    <>
      <InputForm text={"phone number"} type={"number"} id={"phone"} max={11} />
      <InputForm text={"address"} type={"text"} id={"address"} />

      <InputForm text={"zip code"} type={"number"} id={"zip"} max={5} />
    </>
  );
};

export default Contact