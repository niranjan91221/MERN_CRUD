import React from "react";
import { bookBaseUrl } from "../../axiosInstance";

const Home = () => {
  const [bookForm, setBookForm] = React.useState({
    BookName: "",
    BookTitle: "",
    Author: "",
    SellingPrice: "",
    PublishDate: "",
  });

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setBookForm((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = async () => {
    try {
      if (
        !bookForm.BookName ||
        !bookForm.BookTitle ||
        !bookForm.Author ||
        !bookForm.SellingPrice
      ) {
        alert("All field's are required");
        return;
      }

      const { data } = await bookBaseUrl.post("/addbook", bookForm);
      if (data?.Success) {
        alert(data?.Message);
        setBookForm({
          BookName: "",
          BookTitle: "",
          Author: "",
          SellingPrice: "",
          PublishDate: "",
        });
      }
      console.log(data);
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  console.log("BookForm", bookForm);

  return (
    <div className="w-full px-5 min-h-[calc(100vh-80px)]">
      {/* Book Details Form */}
      <div className="w-full grid grid-cols-5 gap-4 my-4">
        <div className="w-full flex flex-col gap-2">
          <label
            htmlFor="bookName"
            className="block text-gray-700 font-medium mt-4"
          >
            Book Name
          </label>
          <input
            type="text"
            id="bookName"
            placeholder="Book Name"
            className="w-full border-2 border-gray-300 rounded-md p-2 mt-1"
            name="BookName"
            value={bookForm.BookName}
            onChange={handleFormChange}
          />
        </div>
        <div className="w-full flex flex-col gap-2">
          <label
            htmlFor="bookTitle"
            className="block text-gray-700 font-medium mt-4"
          >
            Book Title
          </label>
          <input
            type="text"
            id="bookTitle"
            placeholder="Book Title"
            className="w-full border-2 border-gray-300 rounded-md p-2 mt-1"
            name="BookTitle"
            value={bookForm.BookTitle}
            onChange={handleFormChange}
          />
        </div>
        <div className="w-full flex flex-col gap-2">
          <label
            htmlFor="bookAuthor"
            className="block text-gray-700 font-medium mt-4"
          >
            Author
          </label>
          <input
            type="text"
            id="bookAuthor"
            placeholder="Author"
            className="w-full border-2 border-gray-300 rounded-md p-2 mt-1"
            name="Author"
            value={bookForm.Author}
            onChange={handleFormChange}
          />
        </div>
        <div className="w-full flex flex-col gap-2">
          <label
            htmlFor="bookPrice"
            className="block text-gray-700 font-medium mt-4"
          >
            Selling Price
          </label>
          <input
            type="text"
            id="bookPrice"
            placeholder="Selling Price"
            className="w-full border-2 border-gray-300 rounded-md p-2 mt-1"
            name="SellingPrice"
            value={bookForm.SellingPrice}
            onChange={handleFormChange}
          />
        </div>
        <div className="w-full flex flex-col gap-2">
          <label
            htmlFor="bookPublish"
            className="block text-gray-700 font-medium mt-4"
          >
            Publish Date
          </label>
          <input
            type="date"
            id="bookPublish"
            className="w-full border-2 border-gray-300 rounded-md p-2 mt-1"
            name="PublishDate"
            value={bookForm.PublishDate}
            onChange={handleFormChange}
          />
        </div>
      </div>

      {/* Submit Button */}
      <div className="w-full flex justify-end">
        <button
          type="submit"
          className="bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 cursor-pointer"
          onClick={handleSubmit}
        >
          Submit
        </button>
      </div>

      {/* Book List Table */}
      <div className="w-full mt-8 overflow-x-auto">
        <div className="w-full">
          <table className="w-full bg-white divide-y divide-gray-300">
            <thead className="bg-gray-50">
              <tr>
                <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Book Name
                </th>
                <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Book Title
                </th>
                <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Author
                </th>
                <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Selling Price
                </th>
                <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Publish Date
                </th>
              </tr>
            </thead>
            <tbody>
              {/* Book rows will be populated here */}
              <tr className="bg-white divide-y divide-gray-300 hover:bg-gray-100">
                <td className="px-6 py-4 whitespace-nowrap">
                  Example Book Name
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  Example Book Title
                </td>
                <td className="px-6 py-4 whitespace-nowrap">Example Author</td>
                <td className="px-6 py-4 whitespace-nowrap">$19.99</td>
                <td className="px-6 py-4 whitespace-nowrap">2024-01-01</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Home;
