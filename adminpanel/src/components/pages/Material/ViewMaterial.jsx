import axios from "axios";
import React, { useEffect, useState } from "react";
import { BiSearch } from "react-icons/bi";
import { FaPen } from "react-icons/fa";
import { FiFilter } from "react-icons/fi";

import { GrNext, GrPrevious } from "react-icons/gr";

import { MdFilterAltOff } from "react-icons/md";
import { Link } from "react-router";
import { toast } from "react-toastify";

export default function ViewMaterial() {
  let [material, setMaterial] = useState([]);

  let [page, setPage] = useState(1);
  let limit = 9;
  let [totalPages, setTotalPages] = useState(1);

  let [search, setSearch] = useState("");
  let [showfilter, setShowfilter] = useState(false);

  let [changeStatus, setChangeStatus] = useState(false);

  let [checkedvalue, setCheckedvalue] = useState([]);

  let searchfilter = (e) => {
    e.preventDefault();
    setSearch(e.target.search.value);
  };

  useEffect(() => {
    axios
      .post("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/material/view", {
        name: search,
        page: page,
        limit: limit,
      })
      .then((res) => {
        if (res.data.status == true) {
          setMaterial(res.data._data);
          setTotalPages(res.data.pagination.total_pages );
          setPage(res.data.pagination.current_page)
        } else {
          setMaterial([]);  
          setTotalPages(1);
        }
      })
      .catch(() => {
        toast.error("Something went wrong...!")
      });
  }, [search, changeStatus, page, limit]);

  let checkedall = () => {
    if (checkedvalue.length === material.length) {
      setCheckedvalue([]);
    } else {
      let d = [];
      material.forEach((item) => {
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
    if (checkedvalue.length > 0) {
      axios
        .put("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/material/change-status", {
          id: checkedvalue,
        })
        .then((res) => {
          if (res.data.status == true) {
            setChangeStatus(!changeStatus);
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

  let deletematerial = () => {
    if (checkedvalue.length > 0) {
      if (
        window.confirm("Are you sure you want to delete the selected color/s?")
      ) {
        axios
          .post("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/material/delete", {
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

  let handlePrev = (e) => {
    e.preventDefault();
    if (page > 1) {
      setPage(page - 1);
      
    }
    console.log(page)
      
  };
  let handleNext = (e) => {
    e.preventDefault();
    if (page < totalPages) {
      setPage(page + 1); 
    }
  };

  return (
    <div>
      {/* Add your content here */}
      <h3 className="text-lg border-b border-gray-400 py-3 mb-3">
        Home/
        <Link to="/material/add" className="text-blue-500 hover:text-blue-700">
          Material
        </Link>
        <span>/View</span>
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
          <BiSearch className="text-xl" />
        </button>
      </form>

      <div className="border border-gray-300 rounded-lg m-[70px]">
        <div className="grid grid-cols-2 items-center justify-center bg-gray-200 py-4 px-4">
          <h2 className="text-2xl font-semibold">View Material</h2>
          <div className="flex items-center justify-center gap-4 ms-9">
            <button
              type="button"
              className="bg-blue-400 rounded-lg p-3"
              onClick={() => setShowfilter(showfilter == false ? true : false)}
            >
              {showfilter ? (
                <MdFilterAltOff className="text-white text-xl" />
              ) : (
                <FiFilter className="text-white text-xl" />
              )}
            </button>
            <button
              type="button"
              onClick={checkstatus}
              className="bg-green-700 py-3 rounded-lg text-xl text-white font-medium px-8"
            >
              Change Status
            </button>
            <button
              type="button"
              onClick={deletematerial}
              className="bg-red-600 py-3 px-9 text-xl font-medium rounded-lg text-white"
            >
              Delete
            </button>
          </div>
        </div>
        <ul className="text-sm font-medium bg-white dark:bg-gray-700 dark:text-white">
          <li className="w-full border-gray-200 rounded-t-lg dark:border-gray-600 py-3 px-4 grid grid-cols-2 justify-between items-center gap-9">
            <div className="flex items-center gap-9">
              <input
                id="vue-checkbox"
                onChange={checkedall}
                checked={
                  checkedvalue.length === material.length && material.length > 0
                    ? "checked"
                    : ""
                }
                type="checkbox"
                value=""
                className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"
              />
              <label className="w-full py-3 ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">
                Material Name
              </label>
            </div>

            <ul className="grid grid-cols-3 text-md col justify-between items-center">
              <li>Order</li>
              <li>Status</li>
              <li>Action</li>
            </ul>
          </li>

          {material.length > 0 ? (
            material.map((item, index) => {
              return (
                <li
                  key={index}
                  className="w-full border-gray-200 rounded-t-lg dark:border-gray-600 py-3 px-4 grid grid-cols-2 justify-between items-center gap-9"
                >
                  <div className="flex items-center gap-9">
                    <input
                      id="react-checkbox"
                      onChange={() => singlecheck(item._id)}
                      checked={checkedvalue.includes(item._id) ? "checked" : ""}
                      type="checkbox"
                      value=""
                      className="w-4 h-4 text-blue-600 bg-blue-100 border-blue-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-blue-700 dark:focus:ring-offset-blue-700 focus:ring-2 dark:bg-blue-600 dark:border-blue-500"
                    />
                    <label className="w-full capitalize py-3 ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">
                      {item.name}
                    </label>
                  </div>

                  <ul className="grid grid-cols-3 text-md col justify-between items-center">
                    <li>{item.order}</li>
                    <li>
                      <button
                        type="button"
                        className="bg-green-400 py-3 px-8 rounded-md text-md"
                      >
                        Active
                      </button>
                    </li>
                    <li>
                      <Link to={`/material/update/${item._id}`}>
                        <button
                          type="button"
                          className="bg-blue-800 w-[60px] h-[60px] rounded-full flex justify-center items-center"
                        >
                          <FaPen className="text-2xl text-white" />
                        </button>
                      </Link>
                    </li>
                  </ul>
                </li>
              );
            })
          ) : (
            <p className="text-center text-2xl font-semibold py-7">
              No Material Found
            </p>
          )}
        </ul>
        
      </div>
      
      <div className="flex items-center justify-center gap-3 my-6">
        <button
          onClick={handlePrev}
          className="py-3.5 flex gap-2 items-center text-white text-md font-bold bg-[#1b1f4d] rounded-xl px-6 border cursor-pointer "
        >
          <GrPrevious /> Prev
        </button>
        <button className="w-10 h-10 border rounded-lg group hover:bg-[#4d228d] hover:border-0">{page}</button>
        <button
          onClick={handleNext}
          className="py-3.5 bg-[#1b1f4d] text-white text-md font-bold rounded-xl flex items-center gap-2 px-6 border"
        >
          Next <GrNext className="text-white text-md font-bold"/>
        </button>
      </div>
      <div className="text-center  mb-8">
        Page {page} of {totalPages}
      </div>

    </div>
  );
}
