import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaPen } from "react-icons/fa";
import { FiFilter } from "react-icons/fi";
import { GrNext, GrPrevious } from "react-icons/gr";
import { MdFilterAltOff } from "react-icons/md";
import { Link } from "react-router";
import { toast } from "react-toastify";

export default function ViewSubCategory() {
  let [activefilter, setactivefilter] = useState(false);

  let [changestatus, setChangeStatus] = useState(false);
  let [checkedvalue, setCheckedvalue] = useState([]);

  let [page, setPage] = useState(1);
  let limit = 10;
  let [totalPages, setTotalPages] = useState(1);
  let [subcategories, setSubCategories] = useState([]);
  let [parentcategory, setParentCategory] = useState("");
  let [searchitem, setSearchItem] = useState("");
  let [imagePath, setImagePath] = useState("");
  let [parentcategories, setParentCategories] = useState([]);

  useEffect(() => {
    axios
      .post("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/category/view", {
        name: searchitem,
      })
      .then((res) => {
        if (res.data.status == true) {
          setParentCategories(res.data._data);
        } else {
          setParentCategories([]);
        }
      })
      .catch(() => {
        toast.error("Something went wrong...!")
      });
  }, [searchitem]);

  useEffect(() => {
    axios
      .post("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/sub-category/view", {
        name: searchitem,
        parent_category_id: parentcategory,
        page: page,
        limit: limit
      })
      .then((res) => {
        if (res.data.status == true) {
          setSubCategories(res.data._data);
          setImagePath(res.data.image_path);
          setTotalPages(res.data.paggination.total_pages || 1);
          setPage(res.data.paggination.current_page);
          toast.success(res.data.msg);
        } else {
          toast.info("No Data Found");
        }
      })
      .catch(() => {
        toast.error("Something went wrong...!")
      });
  }, [searchitem, parentcategory, page, changestatus, limit]);

  let formsubmit = (event) => {
    event.preventDefault();
    setParentCategory(event.target.parent_category_id.value);
    setSearchItem(event.target.searchitem.value);
  };

  let checkeddAll = () => {
    if (checkedvalue.length === subcategories.length) {
      setCheckedvalue([]);
    } else {
      let d = [];
      subcategories.forEach((item) => {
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
        .put("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/sub-category/change-status", {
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
        window.confirm("Are you sure you want to delete the selected color/s?")
      ) {
        axios
          .post("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/sub-category/delete", {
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
      <h3 className="text-lg border-b border-gray-400 py-3 mb-3">
        Home/
        <Link
          to="/category/sub-category/add"
          className="text-blue-500 hover:text-blue-700"
        >
          Sub Category
        </Link>
        <span>/View</span>
      </h3>

      <div
        className={`rounded-lg border border-gray-300 px-5 py-5 max-w-[1220px] mx-auto mt-10 block ${
          activefilter ? "block" : "hidden"
        }`}
      >
        <form
          className="grid grid-cols-[40%_35%_5%] gap-[1%] items-center "
          onSubmit={formsubmit}
        >
          <div className="">
            <select
              name="parent_category_id"
              className="border  border-gray-300 text-gray-900  text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 block w-full p-3"
            >
              <option value="">Select Parent Category</option>
              {parentcategories.length > 0 ? (
                parentcategories.map((item, index) => {
                  return (
                    <option value={item._id} key={index}>
                      {item.name}
                    </option>
                  );
                })
              ) : (
                <option value="">No Parent Category Found</option>
              )}
            </select>
          </div>

          <input
            type="text"
            name="searchitem"
            id="simple-search"
            className="border border-gray-300 focus:border-gray-500 focus:ring-gray-500 text-sm rounded-lg block w-full p-3  "
            placeholder="Search Sub Category..."
      
          />

          <button
            type="submit"
            className="py-2.5 text-sm font-medium text-white bg-blue-700 rounded-lg border border-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
          >
            <span>Search</span>
          </button>
        </form>
      </div>
      <div className="border border-gray-300 rounded-lg m-[70px]">
        <div className="grid grid-cols-2 items-center justify-center bg-gray-200 py-4 px-4">
          <h2 className="text-3xl font-semibold">View Category</h2>
          <div className="flex items-center justify-center gap-4 ms-9">
            <button
              type="button"
              className="bg-blue-400 rounded-lg p-3"
              onClick={() => setactivefilter(!activefilter)}
            >
              {activefilter ? (
                <MdFilterAltOff className="text-2xl" />
              ) : (
                <FiFilter className="text-2xl" />
              )}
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
          <li class="w-full border-gray-200 rounded-t-lg dark:border-gray-600 py-3 px-4 grid grid-cols-2 justify-between items-center">
            <div class="flex items-center gap-3 ">
              <input
                id="vue-checkbox"
                onChange={checkeddAll}
                checked={
                  checkedvalue.length === subcategories.length &&
                  subcategories.length > 0
                    ? "checked"
                    : ""
                }
                type="checkbox"
                value=""
                class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"
              />
              <label class="w-full p-3 text-sm font-medium text-gray-900 dark:text-gray-300">
                Parent Category Name
              </label>
            </div>

            <ul className="grid grid-cols-5 text-md gap-7 col justify-between items-center">
              <li>Sub Category Name</li>
              <li>Image</li>
              <li>Order</li>
              <li>Status</li>
              <li>Action</li>
            </ul>
          </li>
          {subcategories.length > 0 ? (
            subcategories.map((item, index) => {
              return (
                <li
                  key={index}
                  class="w-full border-gray-200 rounded-t-lg dark:border-gray-600 py-3 px-4 grid grid-cols-2 justify-between items-center gap-9"
                >
                  <div class="flex items-center gap-3">
                    <input
                      onChange={() => singleCheck(item._id)}
                      checked={checkedvalue.includes(item._id) ? "checked" : ""}
                      id="react-checkbox"
                      type="checkbox"
                      value=""
                      class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"
                    />
                    <label class="w-full p-3 text-sm font-medium text-gray-900 dark:text-gray-300">
                      {item.parent_category_id.name}
                    </label>
                  </div>

                  <ul className="grid grid-cols-5 text-md capitalize">
                    <li>{item.name}</li>
                    <li>
                      <img
                        src={imagePath + item.image}
                        alt="Sub Category Image"
                        className="w-16 h-16 object-cover rounded-full cursor-pointer"
                      />
                    </li>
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
                      <Link to={`/category/sub-category/update/${item._id}`}>
                        <button
                          type="button"
                          className="bg-blue-800 cursor-pointer w-[60px] h-[60px] rounded-full flex justify-center items-center"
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
            <h2 className="text-2xl text-center font-semibold py-5">
              No Data Found
            </h2>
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
