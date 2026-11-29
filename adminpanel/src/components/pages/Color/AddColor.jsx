import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { toast } from "react-toastify";

export default function AddColor() {

  let {id}= useParams();
  
  let navigate=useNavigate()

  let [colordetails, setColordetails] = useState('')

  let url;
  if(id){
    url = `https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/color/update/${id}`;
  }
  else{
    url = 'https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/color/create';
  }

  useEffect(()=>{
    if(id){
      axios.post('https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/color/details',{
        id: id
      })
      .then((res)=>{
        if(res.data.status === true){
          setColordetails(res.data._data);
        }
        else{
          toast.error("Color details not found");
          setColordetails('');
          navigate('/color/view');
        }
      })
      .catch(()=>{
        toast.error("Something went wrong...!")
      })
    }
  })
  //this is for print the value in input field to update ends

  let formhandler = (e) => {
    e.preventDefault();

    let colordata = {
      name: e.target.name.value,
      code: e.target.code.value,
      order: e.target.order.value,
    };

    axios.post(url,colordata)
    .then(()=>{
      toast.success("Color Added Successfully");
      e.target.name.value = "";
      e.target.code.value = "";
      e.target.order.value = "";
      navigate('/color/view');
    })
    .catch(()=>{
      toast.error("Something went wrong...!")
    })
    
    
  };

  return (
    <div>
      <h3 className="text-lg border-b border-gray-400 py-3 mb-3">
        Home/
        <Link to="/color/add" className="text-blue-500 hover:text-blue-700">
          Color
        </Link>
        {
          id ? <span>/update</span> : <span>/add</span>
        }
        
      </h3>
      <div className="mx-9 border border-black rounded-lg">
        <div className="bg-gray-200 rounded-lg py-4 px-4">
          {
          id ?
          <h2 className="text-3xl font-semibold">Update Color</h2>
          : 
          <h2 className="text-3xl font-semibold">Add Color</h2>
        }
          
        </div>

        <form className="grid grid-cols-1 gap-4 p-4" onSubmit={formhandler}>
          
          <div className="grid p-3 col items-center gap-1">
            <label htmlFor="Color">Color</label>
            <input
              type="text"
              autoComplete="off"
              className="w-full py-3 text-gray-400 shadow-sm rounded-lg border ps-4"
              defaultValue={colordetails.name}
              name="name"
              id=""
            />
          </div>
          <div className="grid p-3 col items-center gap-2">
            <label htmlFor="Color">Color Picker</label>
            <div className="flex items-center ">
              <input
                type="color" defaultValue={colordetails.code}
                className="w-10 h-10 rounded-lg border border-gray-300"
                name="code"
              />
            </div>
          </div>
          <div className="grid p-3 col items-center gap-1">
            <label htmlFor="Color">Order</label>
            <input
              type="number" defaultValue={colordetails.order}
              className="w-full py-3 text-gray-400 shadow-sm rounded-lg border ps-4"
              name="order"
              id=""
            />
          </div>
          {id ?
          
          <button
            type="submit"
            className="py-3 px-4 text-lg font-semibold bg-purple-600 rounded-md m-4"
          >
            Update Color
          </button>
          :
          
          <button
            type="submit"
            className="py-3 px-4 text-lg font-semibold bg-purple-600 rounded-md m-4"
          >
            Add Color
          </button>
          }
        </form>
      </div>
    </div>
  );
}
