function Title() {
  return (
    <div className="title flex flex-col items-center max-w-5xl mx-auto text-white">
      <h1 className="text-6xl font-bolder italic">- TO-DO-NOW -</h1>
      <div className="wrapper flex items-center gap-5">
        <hr className="w-[200px]" />
        <p>
          <i className="ri-edit-2-fill text-2xl"></i>
        </p>
        <hr className="w-[200px]" />
      </div>
    </div>
  );
}

export default Title;
