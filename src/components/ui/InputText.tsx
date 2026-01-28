import { useState } from "react";

const InputText = ({ placeholder = "" }) => {
  const { data, setData } = useState<string>("");
  return (
    <>
      <input type="text" placeholder={placeholder} />
    </>
  );
};

export default InputText;
