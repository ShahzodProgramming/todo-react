import { useState } from "react";

function Form({ data, setData }) {
  const [input, setInput] = useState("");

  const addData = () => {
    setData([...data, input])
    console.log(data);
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
      }}
      className="flex justify-center mt-10"
    >
      <input
        type="text"
        placeholder="Todo name"
        className="bg-white p-2"
        onChange={(e) => setInput(e.target.value)}
      />
      <button className="bg-gray-400 p-2" type="submit" onClick={addData}>
        Add task
      </button>
    </form>
  );
}

export default Form;
