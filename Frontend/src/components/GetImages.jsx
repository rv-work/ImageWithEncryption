import{ useEffect, useState } from 'react';

const GetImages = () => {
  const [images, setImages] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const fetchImages = async () => {
      const res = await fetch("http://localhost:5000/api/get", {
      method: "GET",
      headers: {
        "x-access-token": token, 
      },
    });
    const data = await res.json();
      setImages(data); 
    };

    fetchImages();
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-2xl font-semibold mb-4">Image Gallery</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {images?.map((image, index) => (
          <div key={index} className="relative">
            <img
              src={image.url} 
              alt={`Image ${index}`}
              className="w-full h-48 object-cover rounded-lg shadow-md"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default GetImages;
