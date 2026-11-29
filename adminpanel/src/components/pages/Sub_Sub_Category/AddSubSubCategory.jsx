import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { toast } from "react-toastify";

export default function AddSubSubCategory() {

  let { id } = useParams();

  let navigate = useNavigate();

  let [imagePath, setImagePath] = useState("");

  let [image, setImage] = useState("");

  let [subcategories, setsubcategories] = useState([])

  let [categories, setCategories] = useState([]);

  useEffect(() => {
    axios
      .post("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/category/view", {
        page: 1
      })
      .then((res) => {
        if (res.data.status == true) {
          setCategories(res.data._data);
        } else {
          setCategories([]);
        }
      })
      .catch(() => {
        toast.error("Something went wrong...!")
      });
  }, []);
  let [SubSubCategoryDetails, setSubSubCategoryDetails] = useState("")
  useEffect(() => {
    if (id) {
      axios.post('https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/sub-sub-category/details', {
        id: id
      })
        .then((res) => {
          if (res.data.status == true) {
            setImagePath(res.data.image_path)
            setSubSubCategoryDetails(res.data._data)
            setImage(imagePath + res.data._data.image)
          }
          else {
            toast.error("Sub Sub Category details not found");
            setSubSubCategoryDetails("")
            navigate("/category/sub-category/sub-sub-category/view")
          }
        }).catch(() => {
          toast.error("Something went wrong...!")
        })
    }
  }, [id, navigate, imagePath])

  useEffect(() => {
    axios.post("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/sub-category/view", {
      page: 1,
      limit: 15,
    })
      .then((res) => {
        if (res.data.status == true) {
          setsubcategories(res.data._data)
        }
        else {
          toast.error("Sub Category details not found");
          setsubcategories([])
        }
      }).catch(() => {
        toast.error("Something went wrong...!")
      })

  }, [])

  let submitimagefile = () => {
    let fileInput = document.getElementById("image");
    let file = fileInput.files[0];
    setImage(URL.createObjectURL(file));
  };

  let url;
  if (id) {
    url = `https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/sub-sub-category/update/${id}`;
  }
  else {
    url = "https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/sub-sub-category/create";
  }

  let addsubcategoryformsubmit = (e) => {
    e.preventDefault();
    let subcatdata = e.target;
    axios
      .post(url, subcatdata)
      .then((res) => {
        if (res.data.status == true) {
          toast.success(res.data.msg);
          subcatdata = {};
          navigate("/category/sub-category/sub-sub-category/view-items");
        } else {
          toast.error(res.data.message);
        }
      })
      .catch(() => {
        toast.error("Something went wrong...!")
      });
  };

  return (
    <div>
      <h3 className="text-lg border-b border-gray-400 py-3 mb-3">
        Home/
        <Link
          to="/category/sub-category/sub-sub-category/add-items"
          className="text-blue-500 hover:text-blue-700"
        >
          Sub Sub Category
        </Link>
        <span>{id ? "/Update" : "/Add"}</span>
      </h3>

      <div className="mx-9 border border-black rounded-lg my-9">
        <div className="bg-gray-200 rounded-lg py-4 px-4">
          <h2 className="text-3xl font-semibold">{id ? "Update" : "Add"} Sub Sub Category</h2>
        </div>
        <form onSubmit={addsubcategoryformsubmit} autoComplete="off">
          <div className="grid grid-cols-2 p-3 col  justify-between gap-2">
            <div className="">
              <label>Sub Sub Category Image</label>

              <div class="flex flex-col gap-6 items-center justify-center w-full mt-3">
                <label class="flex items-center justify-center w-full py-3 border-2 border-gray-300 rounded-lg cursor-pointer">
                  <input
                    id="image"
                    name="image"
                    onChange={submitimagefile}
                    type="file"
                    accept="image/*"
                  />
                </label>
                {image ? (
                  <img
                    src={image}
                    alt="Preview"
                    className="w-32 h-32 object-cover"
                  />
                ) : (
                  "No Image Selected"
                )}
              </div>
            </div>
            <div className="">
              <div className="">
                <label htmlFor="SubCategory">Parent Category Name</label>
                <select
                  name="parent_category_id" required
                  className="w-full py-3 text-gray-400 shadow-sm rounded-lg border ps-4 my-3"
                >
                  <option value="">Select Parent Category</option>
                  {
                    categories.length > 0 ?
                      categories.map((items, index) => {
                        return (
                          <option key={index} value={items._id} selected={SubSubCategoryDetails?.parent_category_id?._id == items._id ? "selected" : ""} >{items.name}</option>
                        )
                      })
                      :

                      <option value="">No selected option</option>

                  }
                </select>
              </div>
              <div className="">
                <label>Sub Category Name</label>
                <select name="sub_category_id" id="" required
                  className="w-full py-3 text-gray-400 shadow-sm rounded-lg border ps-4 my-3">
                  <option value="">Select Sub Category</option>
                  {
                    subcategories.length > 0 ?

                      subcategories.map((item, i) => {
                        return (
                          <option key={i} value={item._id} selected={SubSubCategoryDetails?.sub_category_id?._id == item._id ? "selected" : ""}>{item.name}</option>

                        )
                      })
                      :
                      <option value="">No Selected Option</option>
                  }
                </select>

              </div>
              <div className="">
                <label>Sub Sub Category Order</label>
                <input
                  type="number"
                  className="w-full py-3 text-gray-400 shadow-sm rounded-lg border ps-4 my-3"
                  name="order" defaultValue={SubSubCategoryDetails.order}
                  id=""
                  placeholder="Sub Sub Category Order"
                />
              </div>
              <div className="">
                <label>Sub Sub Category Name</label>
                <input
                  type="text"
                  className="w-full py-3 text-gray-400 shadow-sm rounded-lg border ps-4 my-3"
                  name="name"
                  id="" defaultValue={SubSubCategoryDetails.name}
                  placeholder="Sub Sub Category Name"
                />
              </div>
            </div>
          </div>
          <button
            type="submit"
            className="py-3 px-4 text-lg font-semibold bg-purple-600 rounded-md m-4"
          >
            {id ? "Update" : "Add"} Sub Sub Category
          </button>
        </form>
      </div>
    </div>
  );
}
