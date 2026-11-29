import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaPen } from "react-icons/fa";
import { FiFilter } from "react-icons/fi";
import { GrNext, GrPrevious } from "react-icons/gr";
import { MdFilterAltOff } from "react-icons/md";
import { Link } from "react-router";
import { toast } from "react-toastify";

export default function ViewProduct() {
  let [products, setproducts] = useState([]);
  let [image_path, setImagePath] = useState();
  let [searchname, setSearchname] = useState("");
  let [showfilter, setShowFilter] = useState(false);
  let [changestatus, setChangeStatus] = useState(false);
  let [checkedvalue, setCheckedvalue] = useState([]);
  let [search_parent_category, setsearch_parent_category] = useState("")
  let [search_color, setsearch_color] = useState("")
  let [search_material, setsearch_material] = useState("")
  let [page, setPage] = useState(1);
  let [categories, setcategories] = useState([]);
  let [materials, setmaterials] = useState([]);
  let [color, setcolor] = useState([]);
  let [stock, setstock] = useState(null)
  let [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    axios
      .post("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/product/view", {
        name: searchname,
        parent_category_ids: search_parent_category,
        color_ids: search_color,
        stocks: stock,
        material_ids: search_material,
        page: page,
      })
      .then((res) => {
        if (res.data.status == true) {
          setproducts(res.data._data);
          setImagePath(res.data.image_path);
          setPage(res.data.paggination.current_page)
          setTotalPages(res.data.paggination.total_pages);
        } else {
          setproducts([]);
        }
      })
      .catch(() => {
        toast.error("Something went wrong...!")
      });
  }, [searchname, page, changestatus, search_parent_category, search_color, search_material, stock]);

  let searchfilter = (e) => {
    e.preventDefault();
    if (e.target.value == "") {
      setSearchname("");
      return;
    } else {
      setSearchname(e.target.searchitem.value);
      setsearch_parent_category(e.target.parent_category_ids.value)
      setsearch_color(e.target.color_ids.value)
      setstock(e.target.searchstock.value)
      setsearch_material(e.target.material_ids.value)
    }
  };

  useEffect(() => {
    axios
      .post("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/category/view", {})
      .then((result) => {
        setcategories(result.data._data);
      })
      .catch(() => {
        toast.error("Something went wrong...!")
      });
  }, []);

  useEffect(() => {
    axios
      .post("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/material/view", {})
      .then((result) => {
        setmaterials(result.data._data);
      })
      .catch(() => {
        toast.error("Something went wrong...!")
      });
  }, []);

  useEffect(() => {
    axios
      .post("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/color/view", {})
      .then((result) => {
        setcolor(result.data._data);
      })
      .catch(() => {
        toast.error("Something went wrong...!")
      });
  }, []);

  let checkeddAll = () => {
    if (checkedvalue.length === products.length) {
      setCheckedvalue([]);
    } else {
      let d = [];
      products.forEach((item) => {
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
      setChangeStatus(!changestatus)
      axios
        .put("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/product/change-status", {
          id: checkedvalue,
          status: changestatus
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

  let deleteProduct = () => {
    if (checkedvalue.length > 0) {
      if (
        window.confirm("Are you sure you want to delete the selected color/s?")
      ) {
        axios
          .post("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/product/delete", {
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

  let handlePrev = () => {
    if (page > 1) {
      setPage(page - 1);
    }
  };
  let handleNext = () => {
    if (page < totalPages) {
      setPage(page + 1);
    }
  };

  return (
    <div>
      {/* Add your content here */}
      <h3 className="text-lg border-b border-gray-400 py-3 mb-3">
        Home/
        <Link
          to="/Product/add-product-items"
          className="text-blue-500 hover:text-blue-700"
        >
          Product
        </Link>
        <span>/View</span>
      </h3>

      <form
        className={`rounded-lg py-2 px-3 mx-auto border border-gray-300 max-w-[1000px]  ${showfilter ? "block" : "hidden"
          }`}
        onSubmit={searchfilter}
        autoComplete="off"
      >
        <input
          type="text"
          name="searchitem"
          id="simple-search"
          className="border border-gray-300 focus:border-gray-500 focus:ring-gray-500 text-sm rounded-lg py-2.5 ps-5 w-full  "
          placeholder="Search By Product Name..."
        />
        <div className="grid lg:grid-cols-3 flex-wrap items-center gap-2 mt-2">
          <select name="parent_category_ids" id="" className="border border-gray-300 focus:border-gray-500 focus:ring-gray-500 text-sm rounded-lg py-2.5 ps-5 w-full">
            <option value="">Select One Category Option</option>
            {
              categories.length > 0 ?
                categories.map((category, index) => {
                  return (
                    <option key={index} value={category._id}>{category.name}</option>
                  )
                })
                :
                <option value="Nothing">Nothing</option>
            }
          </select>

          <select name="material_ids" id="" className="border border-gray-300 focus:border-gray-500 focus:ring-gray-500 text-sm rounded-lg py-2.5 ps-5 w-full">
            <option value="">Select One Metarial Option</option>
            {
              materials.length > 0 ?
                materials.map((material, index) => {
                  return (
                    <option key={index} value={material._id}>{material.name}</option>
                  )
                })
                :
                <option value="Nothing">Nothing</option>
            }
          </select>

          <select name="color_ids" id="" className="border border-gray-300 focus:border-gray-500 focus:ring-gray-500 text-sm rounded-lg py-2.5 ps-5 w-full">
            <option value="">Select One Color Option</option>
            {
              color.length > 0 ?
                color.map((color, index) => {
                  return (
                    <option key={index} value={color._id}>{color.name}</option>
                  )
                })
                :
                <option value="Nothing">Nothing</option>
            }
          </select>


          <input
            type="number"
            name="searchstock"
            id="simple-search"
            className="border border-gray-300 focus:border-gray-500 focus:ring-gray-500 text-sm rounded-lg py-2.5 ps-5 w-full  "
            placeholder="Search By Stocks..."
          />

        </div>

        <button
          type="submit"
          className="py-2.5 px-5 text-sm font-medium text-white bg-blue-700 rounded-lg border border-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
        >
          Search
        </button>
      </form>

      <div className="border border-gray-300 rounded-lg m-2">
        <div className="grid grid-cols-2 items-center justify-center bg-gray-200 py-4 px-4">
          <h2 className="text-3xl font-semibold">View Product</h2>
          <div className="flex items-center justify-center gap-4 ms-9">
            <button
              type="button"
              className="bg-blue-400 rounded-lg p-3"
              onClick={() => setShowFilter(!showfilter)}
            >
              {
                showfilter ?
                  <MdFilterAltOff className="text-2xl text-white" />
                  :
                  <FiFilter className="text-white text-4xl" />
              }
            </button>
            <button
              onClick={Changestatus}
              type="button"
              className="bg-green-700 py-3 rounded-lg text-2xl text-white font-medium px-8"
            >
              Change Status
            </button>
            <button
              onClick={deleteProduct}
              type="button"
              className="bg-red-600 py-3 px-9 text-2xl font-medium rounded-lg text-white"
            >
              Delete
            </button>
          </div>
        </div>

        <div className="">
          <table className="w-full text-md text-gray-500 dark:text-gray-400">
            <thead className="text-sm text-center text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
              <tr>
                <th scope="col" className=" py-3 ">
                  <input
                    type="checkbox"
                    name="" className="m-1"
                    id=""
                    onChange={checkeddAll}
                    checked={
                      checkedvalue.length == products.length &&
                        products.length > 0
                        ? "checked"
                        : ""
                    }
                  />
                  Product name
                </th>
                <th scope="col" className=" py-3">
                  Image
                </th>
                <th scope="col" className=" py-3">
                  Category
                </th>
                <th scope="col" className=" py-3">
                  Sub Category
                </th>
                <th scope="col" className=" py-3">
                  Sub Sub Category
                </th>
                <th scope="col" className=" py-3">
                  Material
                </th>
                <th scope="col" className=" py-3">
                  Color
                </th>
                <th scope="col" className=" py-3">
                  Order
                </th>
                <th scope="col" className=" py-3">
                  Stocks
                </th>
                <th scope="col" className=" py-3">
                  Actual Price
                </th>
                <th scope="col" className=" py-3">
                  Sell Price
                </th>
                <th scope="col" className=" py-3">
                  Action
                </th>
                <th scope="col" className=" py-3">
                  Edit
                </th>
              </tr>
            </thead>
            <tbody>
              {products.length > 0 ? (
                products.map((item, index) => {
                  return (
                    <tr
                      key={index}
                      className="bg-white text-center border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200"
                    >
                      <td
                        scope="row"
                        className=" py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                      >
                        <input
                          type="checkbox"
                          name=""
                          id=""
                          onChange={() => singleCheck(item._id)}
                          checked={
                            checkedvalue.includes(item._id) ? "checked" : ""
                          }
                        />
                        <p className="text-wrap">{item.name}</p>
                      </td>
                      <td className="">
                        <img
                          src={image_path + item.image}
                          alt="Image"
                          className="w-10 h-10 "
                        />
                      </td>
                      <td className=" py-4">
                        {item.parent_category_ids?.[0]?.name ?? "No Category"}
                      </td>
                      <td className=" py-4">
                        {
                          item.sub_category_ids?.length > 0 ?
                            item.sub_category_ids.map((value, index) => {
                              return (
                                <h1 key={index}>{value.name}</h1>
                              )
                            })
                            :

                            <p>No Sub Category..</p>
                        }
                      </td>
                      <td className=" py-4">
                        {item.sub_sub_category_ids?.[0]?.name ?? "No Sub Sub Category"}
                      </td>
                      <td className=" py-4">{item.material_ids?.[0]?.name}</td>
                      <td className=" py-4">{item.color_ids?.[0]?.name}</td>
                      <td className=" py-4">{item.order}</td>
                      <td className=" py-4">{item.stocks}</td>
                      <td className=" py-4">{item.actual_price}</td>
                      <td className=" py-4">{item.sell_price}</td>
                      <td className=" py-4">
                        {item.status == true ? "Deactive" : "Active"}
                      </td>
                      <td className=" py-4">
                        <Link
                          to={`/Product/update/${item._id}`}
                          className="font-medium hover:underline"
                        >
                          <FaPen className="text-md w-10 h-10 border border-gray-400 p-1.5 rounded-full text-center" />
                        </Link>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <td colSpan={12} className="text-center">
                  No any product data found !
                </td>
              )}
            </tbody>
          </table>
        </div>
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
