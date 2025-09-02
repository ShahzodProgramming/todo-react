function List({ data, setData }) {
  const delData = (index) => {
    setData(
      data.filter((e, i) => index !== i)
    );
  };

  return (
    <ul className="text-white mx-auto flex flex-col items-center">
      {data.map((e, i) => (
        <li>
          {e} 
          <i className="ri-delete-bin-line bg-gray-400 p-1" onClick={() => delData(i)}></i>
        </li>
      ))}
    </ul>
  );
}

export default List;
