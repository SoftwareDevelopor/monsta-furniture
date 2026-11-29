import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { toast } from "react-toastify";

export default function AddMaterial() {


  let { id } = useParams()

  let navigate = useNavigate();

  let url;
  if (id) {
    url = `https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/material/update/${id}`;
  }
  else {
    url = 'https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/material/create';
  }


  //this is for print the value in input field to update starts
  let [materialdetails, setMaterialdetails] = useState('')
  useEffect(() => {
    if (id) {
      axios.post('https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/material/details', {
        id: id
      })
        .then((res) => {
          if (res.data.status === true) {
            setMaterialdetails(res.data._data);
          }
          else {
            toast.error("Color details not found");
            setMaterialdetails('');
            navigate("/material/view");
          }
        })
        .catch(() => {
          toast.error("Something went wrong..!");
        })
    }
  })
  //this is for print the value in input field to update ends

  let formhandle = (e) => {
    e.preventDefault();
    let materialdata = {
      name: e.target.Name.value,
      order: e.target.Order.value,
    };

    axios
      .post(url, materialdata)
      .then((res) => {
        if (res.data.status == true) {
          toast.success(res.data.msg);
          e.target.Name.value = "";
          e.target.Order.value = "";
          navigate("/material/view");
        }
        else{
          toast.info(res.data.msg)
        }
      })
      .catch(() => {
        toast.error("Something went wrong..!")
      });
  };

  return (
    <div>
      <h3 className="text-lg border-b border-gray-400 py-3 mb-3">
        Home/
        <Link to="/material/add" className="text-blue-500 hover:text-blue-700">
          Material
        </Link>
        <span>{id ? "/Update" : "/Add"}</span>
      </h3>
      <div className="mx-9 border border-black rounded-lg">
        <div className="bg-gray-200 rounded-lg py-4 px-4 border-b">
          <h2 className="text-3xl font-semibold">{id ? "Update" : "Add"} Material</h2>
        </div>
        <form action="" onSubmit={formhandle}>
          <div className="grid p-3 col items-center gap-1">
            <label>Material Name</label>
            <input
              type="text"
              defaultValue={materialdetails.name}
              className="w-full py-3 capitalize text-gray-800 shadow-sm rounded-lg border ps-4"
              name="Name"

            />
          </div>
          <div className="grid p-3 col items-center gap-1">
            <label>Order</label>
            <input
              type="number" defaultValue={materialdetails.order}
              className="w-full py-3 text-gray-800 shadow-sm rounded-lg border ps-4"
              name="Order"
              min={0}
            />
          </div>
          <button
            type="submit"
            className="py-3 px-4 text-lg font-semibold bg-purple-600 rounded-md m-4"
          >
            {id ? "Update" : "Add"} Material
          </button>
        </form>
      </div>
    </div>
  );
}
