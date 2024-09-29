import React, { useEffect, useState } from "react";
import axios from "axios";
import { LuClipboardList } from "react-icons/lu";
import { IoSearch } from "react-icons/io5";
import { ImCross } from "react-icons/im";
import Acronym from "../../assets/Acronym.png";
import { MdEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";

import { FaPlus } from "react-icons/fa";

const Analytics = () => {
  const API_URL = "http://localhost:5000/api/acronym";

  const [modal, setmodal] = useState(false);
  const [update, setupdate] = useState(false);

  const [search, setSearch] = useState("");

  const [item, setItem] = useState(null);

  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState({
    title: "",
    abbreviation: "",
    description: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewItem({
      ...newItem,
      [name]: value,
    });
  };

  // Function to create a new acronym
  const createItem = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(API_URL, { ...newItem });

      if (data.status) {
        setNewItem({ title: "", abbreviation: "", description: "" }); // Clear the form
        alert("Record added successfully");
      }

      setmodal(false);
      setNewItem({ title: "", abbreviation: "", description: "" }); // Clear the form
    } catch (error) {
      alert(error.response.data.message);
      console.error("Error creating item", error);
    }
  };

  // Function to update a existing acronym data
  const updateItem = async (e) => {
    console.log(newItem);
    e.preventDefault();
    try {
      const { data } = await axios.put(`${API_URL}/${newItem._id}`, {
        ...newItem,
      });
      // return response.data;

      console.log(data);

      if (data.status) {
        alert("Record updated successfully");
        setItem(data.updatedItem);
      }
      setmodal(false);
      setNewItem({ title: "", abbreviation: "", description: "" }); // Clear the form
    } catch (error) {
      alert(error.response.data.message);
      console.error("Error creating item", error);
    }
  };

  // Function to delete a existing acronym data
  const deleteItem = async (item) => {
    try {
      const { data } = await axios.delete(`${API_URL}/${item._id}`);
      // return response.data;

      console.log(data);

      if (data.status) {
        alert("Record deleted successfully");
        setItem(null);
      }
    } catch (error) {
      alert(error.response.data.message);
      console.error("Error creating item", error);
    }
  };

  // Fetching all acronyms data
  const getItems = async (title) => {
    try {
      if (!title) {
        return;
      }

      const { data } = await axios.post(`${API_URL}/get`, { title });

      if (data.status) {
        const items = data.items;
        setItems(items);
      }
    } catch (error) {
      alert(error.response.data.message);
      console.error("Error creating item", error);
    }
  };

  return (
    <div className="relative p-8 h-full flex flex-col justify-center items-center gap-8 ">
      {/* <div className="uppercase border-b-2 border-black text-3xl font-bold mb-4">
        Acronyms
      </div> */}
      <img src={Acronym} alt="" />
      <div
        className={`mb-4 relative w-[60%] flex gap-2 items-center text-lg border-2 shadow-[2px_2px__black] bg-slate-50 border-black  ${
          search ? "rounded-ss-3xl rounded-se-3xl" : "rounded-3xl"
        } p-2 px-3`}
      >
        <IoSearch className="text-xl" />
        <input
          type="text"
          className="outline-none flex-grow"
          placeholder="search..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            getItems(e.target.value);
          }}
        />

        {search && (
          <div className="absolute top-full left-0 w-full max-h-[400px] m-auto bg-white border-2  border-black p-1 rounded-es-3xl rounded-ee-3xl shadow-[0_2px_white] overflow-auto">
            {items && items.length > 0 ? (
              items.map((item, i) => (
                <div
                  key={i}
                  onClick={() => {
                    setItem(item);
                    getItems("");
                    setSearch("");
                  }}
                  className="flex items-center gap-3 p-2 hover:bg-slate-200 rounded-md"
                >
                  <IoSearch className="text-md" /> {item?.title}
                  {/* {item?.abbreviation ? `- ${item?.abbreviation}` : ""} */}
                </div>
              ))
            ) : (
              <div className="text-center p-6 text-md">No Records Found...</div>
            )}
          </div>
        )}
      </div>
      <div
        onClick={() => {
          setmodal(true);
        }}
        className=" flex gap-2 items-center text-lg  font-bold  text-white cursor-pointer hover:underline rounded-lg "
      >
        Add new?
      </div>
      {modal && (
        <div className="h-screen w-full bg-[#00000070] flex justify-center items-center absolute z-10">
          <form
            onSubmit={createItem}
            className="relative bg-white mt-2 flex flex-col gap-2 w-[500px] p-4 border border-black rounded-lg shadow-[0_0_5px]"
          >
            <div
              className="bg-red-700 text-white p-1 absolute right-2 top-2 rounded"
              onClick={() => {
                setNewItem({
                  title: "",
                  abbreviation: "",
                  description: "",
                });
                setmodal(false);
              }}
            >
              <ImCross />
            </div>
            <div className="text-center font-bold">
              {newItem?._id ? "Update Record" : "Add Record"}
            </div>
            <input
              type="text"
              name="title"
              value={newItem?.title}
              onChange={handleInputChange}
              placeholder="Title"
              className="p-2 border border-black rounded-lg"
              required
            />
            <input
              type="text"
              name="abbreviation"
              value={newItem?.abbreviation}
              onChange={handleInputChange}
              placeholder="Abbreviations"
              className="p-2 border border-black rounded-lg"
              required
            />
            <textarea
              id=""
              name="description"
              value={newItem?.description}
              onChange={handleInputChange}
              placeholder="Description"
              className="p-2 border border-black rounded-lg"
              required
            ></textarea>
            {newItem?._id ? (
              <div className="w-full grid grid-cols-2 gap-2">
                <button
                  onClick={() => {
                    setNewItem({
                      title: "",
                      abbreviation: "",
                      description: "",
                    });
                    setmodal(false);
                    getItems("");
                    setSearch("");
                  }}
                  className="bg-white text-black border border-black p-2 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  onClick={updateItem}
                  className="bg-green-700 text-white p-2 rounded-lg"
                >
                  Submit
                </button>
              </div>
            ) : (
              <button className="bg-green-700 text-white p-2 rounded-lg">
                Submit
              </button>
            )}
          </form>
        </div>
      )}
      {item && (
        <div className="bg-white relative mt-2 flex flex-col gap-2 w-[60%] p-10 border border-black rounded-lg shadow-[0_0_5px]">
          <div className="flex gap-2 absolute right-1 top-1 text-lg">
            <div
              className="bg-blue-700 text-white p-1  rounded"
              onClick={() => {
                setNewItem(item);
                setmodal(true);
                getItems("");
                setSearch("");
              }}
            >
              <MdEdit />
            </div>
            <div
              className="bg-blue-700 text-white p-1  rounded"
              onClick={() => deleteItem(item)}
            >
              <MdDelete />
            </div>
            <div
              className="bg-red-700 text-white p-1  rounded"
              onClick={() => setItem(null)}
            >
              <ImCross />
            </div>
          </div>
          <div className=" p-2 bg-[#dde1e5b3] rounded-lg">
            <span className="font-bold">Title :</span>
            <span> {item?.title} </span>
          </div>
          <div className=" p-2 bg-[#dde1e5b3] rounded-lg">
            <span className="font-bold">Abbreviation :</span>
            <span> {item?.abbreviation}</span>
          </div>
          <div className="bg-[#dde1e5b3]  p-2 rounded-lg">
            <span className="font-bold">Description :</span>
            <span>
              {" "}
              {item?.abbreviation}
              {item?.description}
            </span>
          </div>
          {/* <div className="w-full grid grid-cols-2 gap-2">
            <button
              onClick={() => {
                setNewItem(item);
                setmodal(true);
                getItems("");
                setSearch("");
              }}
              className="bg-green-700 text-white p-2 rounded-lg"
            >
              Update
            </button>
            <button
              onClick={() => deleteItem(item)}
              className="bg-red-700 text-white p-2 rounded-lg"
            >
              Delete
            </button>
          </div> */}
        </div>
      )}
    </div>
  );
};

export default Analytics;
