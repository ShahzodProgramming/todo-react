import Title from "./components/title";
import Form from "./components/form";
import List from "./components/list";
import { useState } from "react";

function App() {
  const [data, setData] = useState([]);

  return (
    <>
      <Title />
      <Form data={data} setData={setData} />
      <List data={data} setData={setData}/>
    </>
  );
}

export default App;
