import { useState } from "react";

const Upload = () => {
  const [file, setFile] = useState(null);

  const handleClick = async () => {
    const token = localStorage.getItem("token");
    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("http://localhost:5000/api/upload", {
      method: "POST",
      headers: {
        "x-access-token": token, 
      },
      body: formData,
    });

    const data = await res.json();
    console.log(data);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full">
        <h2 className="text-xl font-semibold text-center text-gray-800 mb-4">Upload a File</h2>
        <input
          onChange={(e) => setFile(e.target.files[0])}
          type="file"
          name="file"
          className="mb-4 w-full border border-gray-300 rounded-lg p-2"
        />
        <button
          onClick={handleClick}
          className="w-full py-2 px-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400 transition duration-300 ease-in-out"
        >
          Upload
        </button>
      </div>
    </div>
  );
};

export default Upload;
