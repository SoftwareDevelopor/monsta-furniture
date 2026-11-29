import axios from "axios";
import React, { useEffect, useState } from "react";
import { BsSearch } from "react-icons/bs";
import { FaPen } from "react-icons/fa";
import { FiFilter } from "react-icons/fi";
import { MdFilterAltOff } from "react-icons/md";
import { Link } from "react-router";
import { toast } from "react-toastify";

export default function ViewColor() {
  let [color, setColor] = useState([]);
  let [search, setSearch] = useState("");
  let [showfilter, setShowfilter] = useState(false);

  let [changeStatus, setChangeStatus] = useState(false);

  let [checkedvalue, setCheckedvalue] = useState([]);

  useEffect(() => {
    axios
      .post("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/color/view", {
        name: search,
      })
      .then((res) => {
        if (res.data.status == true) {
          setColor(res.data._data);
        } else {
          setColor([]);
        }
      })
      .catch(() => {
        toast.error("Something went wrong...!")
      });
  }, [search, changeStatus]);

  let searchfilter = (e) => {
    e.preventDefault();
    setSearch(e.target.search.value);
  };

  let checkedall = () => {
    if (checkedvalue.length === color.length) {
      setCheckedvalue([]);
    } else {
      let d = [];
      color.forEach((item) => {
        d.push(item._id);
      });
      setCheckedvalue(d);
    }
  };

  let singlecheck = (checkedIdValue) => {
    if (checkedvalue.includes(checkedIdValue)) {
      let filtereddata = checkedvalue.filter((item) => item != checkedIdValue);
      setCheckedvalue(filtereddata);
    } else {
      let d = [...checkedvalue, checkedIdValue];
      setCheckedvalue(d);
    }
  };

  let checkstatus = () => {
    setChangeStatus(!changeStatus);
    if (checkedvalue.length > 0) {
      axios
        .put("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/color/change-status", {
          id: checkedvalue,
          status:changeStatus
        })
        .then((res) => {
          if (res.data.status == true) {
            toast.success(res.data.msg);
          } else {
            toast.error(res.data.msg);
          }
        })
        .catch(() => {
          toast.error("Something went wrong...!")
        });
    } else {
      toast.error("Please select at least one record to change status.");
    }
  };

  let deletecolor = () => {
    if (checkedvalue.length > 0) {
      if (
        window.confirm("Are you sure you want to delete the selected color/s?")
      ) {
        axios
          .post("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/color/delete", {
            id: checkedvalue,
          })
          .then((res) => {
            if (res.data.status == true) {
              setChangeStatus(!changeStatus);
              setCheckedvalue([]);
            }
            
          })
          .catch(() => {
            toast.error("Something went wrong...!")
          });
      }
    } else {
      alert("Please select at least one record to delete.");
    }
  };

  return (
    <div>
      {/* Add your content here */}
      <h3 className="text-lg border-b border-gray-400 py-3 mb-3">
        Home/
        <Link to="/color/add" className="text-blue-500 hover:text-blue-700">
          Color
        </Link>
        <span>/view</span>
      </h3>

      <form
        action=""
        onSubmit={searchfilter}
        className={`items-center gap-2 ${
          showfilter ? "flex" : "hidden"
        } mx-[70px] pt-3`}
        autoComplete="off"
      >
        <input
          type="text"
          name="search"
          placeholder="Search color..."
          className="border border-gray-300 rounded-lg ps-3 w-[300px] py-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
          // You can add value/onChange for controlled input if needed
        />
        <button
          type="submit"
          className="bg-blue-500 w-12 h-12 rounded-lg cursor-pointer flex items-center justify-center"
          // Add onClick handler for search if needed
        >
          <BsSearch className="text-xl" />
        </button>
      </form>

      <div className="border border-gray-300 rounded-lg m-[70px]">
        <div className="grid grid-cols-2 items-center justify-center bg-gray-200 py-4">
          <h2 className="text-2xl font-semibold ps-3">View Color</h2>
          <div className="flex items-center justify-center gap-7 ms-9">
            <button
              type="button"
              onClick={() => setShowfilter(showfilter == false ? true : false)}
              className="bg-blue-400 rounded-lg p-3 cursor-pointer"
            >
              {showfilter ? (
                <MdFilterAltOff className="text-white text-2xl" />
              ) : (
                <FiFilter className="text-white text-2xl" />
              )}
            </button>
            <button
              onClick={checkstatus}
              type="button"
              className="bg-green-700 cursor-pointer p-3 rounded-lg text-xl text-white font-medium"
            >
              Change Status
            </button>
            <button
              onClick={deletecolor}
              type="button"
              className="bg-red-600 py-3 px-5 cursor-pointer text-xl font-medium rounded-lg text-white"
            >
              Delete
            </button>
          </div>
        </div>
        <ul className="text-sm font-medium bg-white dark:bg-gray-700 dark:text-white">
          <li className="w-full border-gray-200 rounded-t-lg dark:border-gray-600 py-3 px-4 grid grid-cols-2 justify-between items-center gap-9">
            <div className="flex items-center gap-9">
              <input
                onChange={checkedall}
                checked={
                  checkedvalue.length === color.length && color.length > 0
                    ? "checked"
                    : ""
                }
                id="vue-checkbox"
                type="checkbox"
                value=""
                className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"
              />
              <label className="w-full py-3 ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">
                Color Name
              </label>
            </div>

            <ul className="grid grid-cols-4 text-md col justify-between items-center">
              <li>Code</li>
              <li>Order</li>
              <li>Status</li>
              <li>Action</li>
            </ul>
          </li>

          {color.length > 0 ? (
            color.map((item, index) => (
              <li
                key={index}
                className="w-full border-gray-200 rounded-t-lg dark:border-gray-600 py-3 px-4 grid grid-cols-2 justify-between items-center gap-9"
              >
                <div className="flex items-center gap-9">
                  <input
                    onChange={() => singlecheck(item._id)}
                    checked={checkedvalue.includes(item._id) ? "checked" : ""}
                    type="checkbox"
                    value=""
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"
                  />
                  <label className="w-full py-3 ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">
                    {item.name}
                  </label>
                </div>

                <ul className="grid grid-cols-4 text-md col justify-between items-center">
                  <li>{item.code}</li>
                  <li>{item.order}</li>
                  <li>
                    <span
                      className={`py-3 px-8 rounded-md text-md text-white font-semibold ${
                        item.status == true ? "bg-green-400" : "bg-red-400"
                      }`}
                    >
                      {item.status == true ? "Active" : "Deactive"}
                    </span>
                  </li>
                  <li>
                    <Link to={`/color/update/${item._id}`}>
                      <button
                        type="button"
                        className="bg-blue-800 w-[60px] h-[60px] rounded-full cursor-pointer flex justify-center items-center"
                      >
                        <FaPen className="text-2xl text-white" />
                      </button>
                    </Link>
                  </li>
                </ul>
              </li>
            ))
          ) : (
            <li>
              <p className="text-center font-bold">No Records Found !!</p>
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}
