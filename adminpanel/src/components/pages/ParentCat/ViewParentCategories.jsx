import axios from "axios";
import React, { useEffect, useState } from "react";
import { BsSearch } from "react-icons/bs";
import { FaPen } from "react-icons/fa";
import { FiFilter } from "react-icons/fi";
import { GrNext, GrPrevious } from "react-icons/gr";
import { Link } from "react-router";
import { toast } from "react-toastify";

export default function ViewParentCategories() {
  let [categories, setCategories] = useState([]);
  let [search, setSearch] = useState("");
  let [showfilter, setShowFilter] = useState(false);
  let [changestatus, setChangeStatus] = useState(false);
  let [checkedvalue, setCheckedvalue] = useState([]);

  let [page, setPage] = useState(1);
  let limit = 10;
  let [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    axios
      .post("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/category/view", {
        name: search,
        page: page,
        limit: limit,
      })
      .then((res) => {
        if (res.data.status == true) {
          setCategories(res.data._data);
          setTotalPages(res.data.paggination.total_pages || 1);
          setPage(res.data.paggination.current_page);
        } else {
          setCategories([]);
          setTotalPages(1);
          setPage(1);
        }
      })
      .catch(() => {
        toast.error("Something went wrong...!")
      });
  }, [search, changestatus, page, limit]);

  let searchfilter = (e) => {
    e.preventDefault();
    if (e.target.search.value === "") {
      setSearch("");
      return;
    } else {
      setSearch(e.target.search.value);
    }
  };

  let checkeddAll = () => {
    if (checkedvalue.length === categories.length) {
      setCheckedvalue([]);
    } else {
      let d = [];
      categories.forEach((item) => {
        d.push(item._id);
      });
      setCheckedvalue(d);
    }
  };

  let singleCheck = (checkedIdValue) => {
    if (checkedvalue.includes(checkedIdValue)) {
      let filtereddata = checkedvalue.filter((item) => item != checkedIdValue);
      setCheckedvalue(filtereddata);
    } else {
      let d = [...checkedvalue, checkedIdValue];
      setCheckedvalue(d);
    }
  };

  let Changestatus = () => {
    if (checkedvalue.length > 0) {
      axios
        .put("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/category/change-status", {
          id: checkedvalue,
        })
        .then((res) => {
          if (res.data.status == true) {
            setChangeStatus(!changestatus);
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

  let deleteCategory = () => {
    if (checkedvalue.length > 0) {
      if (
        window.confirm("Are you sure you want to delete the selected category/ies?")
      ) {
        axios
          .post("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/category/delete", {
            id: checkedvalue,
          })
          .then((res) => {
            if (res.data.status == true) {
              setChangeStatus(!changestatus);
              toast.success(res.data.msg);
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
        <Link to="/category/add" className="text-blue-500 hover:text-blue-700">
          Category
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
          <BsSearch className="text-xl" />
        </button>
      </form>

      <div className="border border-gray-300 rounded-lg m-[70px]">
        <div className="grid grid-cols-2 items-center justify-center bg-gray-200 py-4 px-4">
          <h2 className="text-3xl font-semibold">View Category</h2>
          <div className="flex items-center justify-center gap-4 ms-9">
            <button
              type="button"
              className="bg-blue-400 rounded-lg p-3"
              onClick={() => setShowFilter(!showfilter)}
            >
              <FiFilter className="text-white text-4xl" />
            </button>
            <button
              onClick={Changestatus}
              type="button"
              className="bg-green-700 py-3 rounded-lg text-2xl text-white font-medium px-8"
            >
              Change Status
            </button>
            <button
              onClick={deleteCategory}
              type="button"
              className="bg-red-600 py-3 px-9 text-2xl font-medium rounded-lg text-white"
            >
              Delete
            </button>
          </div>
        </div>
        <ul class="text-sm font-medium bg-white dark:bg-gray-700 dark:text-white">
          <li class="w-full border-gray-200 rounded-t-lg dark:border-gray-600 py-3 px-4 grid grid-cols-2 justify-between items-center gap-9">
            <div class="flex items-center gap-9">
              <input
                id="vue-checkbox"
                type="checkbox"
                onChange={checkeddAll}
                checked={
                  checkedvalue.length === categories.length &&
                  categories.length > 0
                    ? "checked"
                    : ""
                }
                value=""
                class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"
              />
              <label
                
                class="w-full py-3 ms-2 text-sm font-medium text-gray-900 dark:text-gray-300"
              >
                Name
              </label>
            </div>

            <ul className="grid grid-cols-4 text-md col justify-between items-center">
              <li>Image</li>
              <li>Order</li>
              <li>Status</li>
              <li>Action</li>
            </ul>
          </li>
          {categories.length > 0 ? (
            categories.map((categ, i) => {
              return (
                <li
                  key={i}
                  class="w-full border-gray-200 rounded-t-lg dark:border-gray-600 py-3 px-4 grid grid-cols-2 justify-between items-center gap-9"
                >
                  <div class="flex items-center gap-9">
                    <input
                      onChange={() => singleCheck(categ._id)}
                      checked={
                        checkedvalue.includes(categ._id) ? "checked" : ""
                      }
                      id="react-checkbox"
                      type="checkbox"
                      value=""
                      class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"
                    />
                    <label
                      
                      class="w-full py-3 ms-2 text-sm font-medium text-gray-900 dark:text-gray-300"
                    >
                      {categ.name}
                    </label>
                  </div>

                  <ul className="grid grid-cols-4 text-md col justify-between items-center">
                    <li>
                      <img
                        src={`https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/upload/categories/${categ.image}`}
                        alt={categ.name}
                        className="w-20 h-20 rounded-full object-cover"
                      />
                    </li>
                    <li>{categ.order}</li>
                    <li>
                      <button
                        type="button"
                        className="bg-green-400 py-3 px-8 rounded-md text-md"
                      >
                        Active
                      </button>
                    </li>
                    <li>
                      <Link to={`/category/update/${categ._id}`}>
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
        <button className="w-10 h-10 border rounded-lg group hover:bg-[#4d228d] hover:border-0">
          {page}
        </button>
        <button
          onClick={handleNext}
          className="py-3.5 bg-[#1b1f4d] text-white text-md font-bold rounded-xl flex items-center gap-2 px-6 border"
        >
          Next <GrNext className="text-white text-md font-bold" />
        </button>
      </div>
      <div className="text-center  mb-8">
        Page {page} of {totalPages}
      </div>
    </div>
  );
}
