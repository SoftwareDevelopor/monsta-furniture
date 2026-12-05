import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { toast } from "react-toastify";

export default function AddParentCategories() {
  let { id } = useParams();

  let navigate = useNavigate();

  //this is for print the value in input field to update starts
  let [categorydetail, setCategorydetail] = useState("");
  useEffect(() => {
    if (id) {
      axios
        .post(`${import.meta.env.VITE_API_BASE_URL}api/admin/category/details`, {
          id: id,
        })
        .then((res) => {
          if (res.data.status == true) {
            setCategorydetail(res.data);
          } else {
            toast.error("Category details not found");
            setCategorydetail("");
          }
        })
        .catch(() => {
          toast.error("Something went wrong...!")
        });
    }
  });

  let url;
  if (id) {
    url = `${import.meta.env.VITE_API_BASE_URL}api/admin/category/update/${id}`;
  } else {
    url = `${import.meta.env.VITE_API_BASE_URL}api/admin/category/create`;
  }

  let formHandleSubmit = (e) => {
    e.preventDefault();

    let categorydata = {
      name: e.target.name.value,
      order: e.target.order.value
    }
    axios
      .post(url, categorydata)
      .then((res) => {
        if(res.data.status==true){
        toast.success(res.data.msg)
        categorydata.reset();
        navigate("/category/view");
        }
        else{
          toast.info(res.data.msg)
        }
      })
      .catch((error) => {
        console.error(error)
        toast.error("Something went wrong...!")
      });
  };

  return (
    <div>
      <h3 className="text-lg border-b border-gray-400 py-3 mb-3">
        Home/
        <Link to="/category/add" className="text-blue-500 hover:text-blue-700">
          Category
        </Link>
        <span>{id ? "/Update" : "/Add"}</span>
      </h3>
      <div className="mx-9 border border-black rounded-lg my-9">
        <div className="bg-gray-200 rounded-lg py-4 px-4">
          <h2 className="text-3xl font-semibold">
            {id ? "Update" : "Add"} Category
          </h2>
        </div>
        <form action="" onSubmit={formHandleSubmit}>
          <div className="grid grid-cols-2 p-3 col  justify-between gap-2">
            <div className="">
              <div className="">
                <label>Category Name</label>
                <input
                  type="text"
                  defaultValue={categorydetail?._data?.name}
                  className="w-full py-3 capitalize text-gray-400 shadow-sm rounded-lg border ps-4 my-3"
                  name="name"
                  id=""
                />
              </div>
              <div className="">
                <label>Order</label>
                <input
                  type="number"
                  defaultValue={categorydetail?._data?.order}
                  className="w-full py-3 text-gray-400 shadow-sm rounded-lg border ps-4 my-3"
                  name="order"
                  id=""
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="py-3 px-4 text-lg font-semibold bg-purple-600 rounded-md m-4"
          >
            {id ? "Update" : "Add"} Category
          </button>
        </form>
      </div>
    </div>
  );
}
