import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { toast } from "react-toastify";

export default function AddProduct() {
  let { id } = useParams();

  let navigate = useNavigate();

  let [imagepath, setImagePath] = useState("");

  let [categories, setcategories] = useState([]);

  let [productimage, setproductimage] = useState("");

  let [productdetailimage, setproductdetailimage] = useState("");

  let [productdetailimages, setproductdetailimages] = useState([]);

  let [color, setcolor] = useState([]);

  let [subcategories, setsubcategories] = useState([]);

  let [subsubcategories, setSubSubCategories] = useState([]);

  let [productBackIamge, setproductBackIamge] = useState([]);

  let [productdetail, setproductdetail] = useState("");

  let [materials, setmaterials] = useState([]);

  let [page, setPage] = useState(1);

  let limit = 10;

  useEffect(() => {
    axios
      .post("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/category/view", {
        page: page,
        limit: limit
      })
      .then((result) => {
        setcategories(result.data._data);
        setPage(result.data.paggination.current_page);
      })
      .catch(() => {
        toast.error("Something went wrong...!")
      });
  }, [page, limit]);

  useEffect(() => {
    axios
      .post("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/sub-category/view", {
        page: page,
        limit: limit,
      })
      .then((result) => {
        setsubcategories(result.data._data);
        setPage(result.data.paggination.current_page);
      })
      .catch(() => {
        toast.error("Something went wrong...!")
      });
  }, [page, limit]);

  useEffect(() => {
    axios
      .post("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/material/view", {
        page: page,
        limit: limit
      })
      .then((result) => {

        setmaterials(result.data._data);
        setPage(result.data.pagination.current_page)
        // console.log(result.data._data);
      })
      .catch(() => {
        toast.error("Something went wrong...!")
      });
  }, [page, limit]);


  useEffect(() => {
    axios
      .post("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/color/view", {
        page: page,
        limit: limit
      })
      .then((result) => {
        setcolor(result.data._data);
      })
      .catch(() => {
        toast.error("Something went wrong..!")
      });
  }, [page, limit]);


  useEffect(() => {
    axios
      .post("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/sub-sub-category/view-all-sub-sub-categories")
      .then((result) => {
        setSubSubCategories(result.data._data);
      })
      .catch(() => {
        toast.error("Something went wrong..!")
      });
  }, []);

  let formimage = (e) => {
    let file = e.target.files[0];
    setproductimage(URL.createObjectURL(file));
  };

  let formbackimage = (e) => {
    // Convert FileList to a standard array
    const filesArray = Array.from(e.target.files);

    // Update state with all new files combined with the existing ones
    setproductBackIamge((prevImages) => [...prevImages, ...filesArray]);

  };
  // console.log(productBackIamge)
  useEffect(() => {
    if (id) {
      axios
        .post("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/product/product-details", {
          id: id,
        })
        .then((res) => {
          if (res.data.status == true) {
            setproductdetail(res.data._data);
            setImagePath(res.data.image_path);
            setproductdetailimage(imagepath + res.data._data.image);
            setproductdetailimages(imagepath + res.data._data.images)
          } else {
            setproductdetail("");
          }
        })
        .catch(() => {
          toast.error("Something went wrong..!")
        });
    }
  }, [id, imagepath, productdetailimage, productdetailimages]);

  let url;
  if (id) {
    url = `https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/product/update/${id}`;
  } else {
    url = "https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/product/create";
  }
  let formhandle = (e) => {
    e.preventDefault();
    let productdata = e.target;
    axios
      .post(url, productdata)
      .then((res) => {
        if (res.data.status == true) {
          toast.success(res.data.msg);
          navigate("/Product/view-product-items");
        }
        else {
          toast.success(res.data.msg);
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
        <Link
          to="/Product/add-product-items"
          className="text-blue-500 hover:text-blue-700"
        >
          Product
        </Link>
        <span>{id ? "/Update" : "/Add"} Product</span>
      </h3>

      <form action="" onSubmit={formhandle}>
        <div className="grid grid-cols-3 p-3 gap-2">
          <div className="flex gap-[30px] items-center flex-col">
            <div>
              <label>Product Image</label>

              <div class="w-[400px] my-3">
                <label for="dropzone-file" class="flex flex-col items-center justify-center w-full h-[200px] border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500">
                  <div class="flex flex-col items-center w-full justify-center pt-5 pb-6">
                    <svg class="w-8 h-8 mb-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
                      <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2" />
                    </svg>
                    <p class="mb-2 text-sm text-gray-500 dark:text-gray-400">Click to upload
                    </p>
                    <p className='text-2xl font-semibold'> Drag and Drop</p>
                  </div>
                  <input id="dropzone-file" accept="image/*" onChange={formimage} type="file" name='image' class="w-full hidden" />
                </label>
              </div>
              {productimage ? (
                <div className="p-3">
                  <img src={productimage} alt="Product Image" />
                </div>
              ) : (
                productdetailimage ? (
                  <div className="p-3">
                    <img src={productdetailimage} alt="" />
                  </div>
                ) :
                  "No image select"
              )}
            </div>
            <div>
              <label>Sideways Image</label>

              <div class="w-[400px] my-3">
                <label for="sideways" class="flex flex-col items-center justify-center w-full h-[200px] border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500">
                  <div class="flex flex-col items-center w-full justify-center pt-5 pb-6" aria-multiselectable="true">
                    <svg class="w-8 h-8 mb-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
                      <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2" />
                    </svg>
                    <p class="mb-2 text-sm text-gray-500 dark:text-gray-400">Click to upload
                    </p>
                    <p className='text-2xl font-semibold'> Drag and Drop</p>
                  </div>
                  <input id="sideways" multiple="multiple" onChange={formbackimage} type="file" name='images' class="hidden" />
                </label>
              </div>
              <div className="flex flex-wrap items-center gap-1">
                {productBackIamge ? (
                  productBackIamge.map((image, i) => {
                    return (
                      <div key={i} className="p-3 ">
                        <img src={URL.createObjectURL(image)} alt="Product Image" className="w-[150px] rounded-md" />

                      </div>
                    )
                  })
                ) : (
                  "No image selected"
                )}
              </div>
            </div>
          </div>
          <div className="">
            <div className="">
              <label htmlFor="Product">Product Name</label>
              <input
                type="text"
                className="w-full py-3 text-gray-400 shadow-sm rounded-lg border ps-4 my-3"
                name="name"
                defaultValue={productdetail.name}
                id=""
              />
            </div>
            <div className="">
              <label htmlFor="Category">Select Sub Category</label>
              <select
                name="sub_category_ids[]"
                multiple="multiple"
                id=""
                className="w-full py-3 text-gray-400 shadow-sm rounded-lg border ps-4 my-3"
              >
                <option value="">Select Sub Category</option>
                {subcategories.length > 0
                  ? subcategories.map((item, i) => {
                    return (
                      <option
                        key={i}
                        value={item._id}
                        selected={
                          productdetail?.sub_category_ids?.find(value => value._id == item._id)
                            ? "selected"
                            : ""
                        }
                      >
                        {item.name}
                      </option>
                    );
                  })
                  : ""}
              </select>
            </div>
            <div className="">
              <label htmlFor="Material">Select Material</label>
              <select
                name="material_ids"
                id="" multiple="multiple"
                className="w-full py-3 text-gray-400 shadow-sm rounded-lg border ps-4 my-3"
              >
                <option value="">Select Material</option>
                {materials.length > 0
                  ? materials.map((item, i) => {
                    return (
                      <option key={i} value={item._id} selected={productdetail?.material_ids?.find(value => value._id == item._id) ? "selected" : ""}>
                        {item.name}
                      </option>
                    );
                  })
                  : ""}
              </select>
            </div>
            <div className="">
              <label htmlFor="Product-Type">Select Product Type</label>
              <select
                name="product_type"
                id=""
                className="w-full py-3 text-gray-400 shadow-sm rounded-lg border ps-4 my-3"
              >
                <option value={1}>Features</option>
                <option value={2}>New Arrivals</option>
                <option value={3}>On Sale</option>
              </select>
            </div>
            <div className="">
              <label htmlFor="Ratings">Is Top Rated</label>
              <select
                name="is_top_rated"
                id=""
                className="w-full py-3 text-gray-400 shadow-sm rounded-lg border ps-4 my-3"
              >
                <option
                  value="1"
                  selected={productdetail.is_top_rated == 1 ? "selected" : ""}
                >
                  Yes
                </option>
                <option
                  value="0"
                  selected={productdetail.is_top_rated == 0 ? "selected" : ""}
                >
                  No
                </option>
              </select>
            </div>
            <div className="">
              <label htmlFor="Prices">Actual Price</label>
              <input
                type="number"
                defaultValue={productdetail.actual_price} min={1}
                className="w-full py-3 text-gray-400 shadow-sm rounded-lg border ps-4 my-3"
                name="actual_price"
                id=""
              />
            </div>
            <div className="">
              <label htmlFor="Prices">Product Code</label>
              <input
                type="text"
                defaultValue={productdetail.product_code}
                className="w-full py-3 text-gray-400 shadow-sm rounded-lg border ps-4 my-3"
                name="product_code"
                id=""
              />
            </div>
            <div className="">
              <label htmlFor="Stocks">Total In Stocks</label>
              <input
                type="number"
                defaultValue={productdetail.stocks} min={0}
                className="w-full py-3 text-gray-400 shadow-sm rounded-lg border ps-4 my-3"
                name="stocks"
                id=""
              />
            </div>
            <div className="">
              <label htmlFor="Prices">Product Estimate Delivery Days</label>
              <input
                type="text"
                defaultValue={productdetail.estimate_delivery_days}
                className="w-full py-3 text-gray-400 shadow-sm rounded-lg border ps-4 my-3"
                name="estimate_delivery_days"
                id=""
              />
            </div>
          </div>
          <div className="">
            <div className="">
              <label htmlFor="Material">Select Parent Category</label>
              <select
                name="parent_category_ids"
                className="w-full py-3 text-gray-400 shadow-sm rounded-lg border ps-4 my-3"
              >
                <option value="">--Select Parent Category--</option>
                {categories.length > 0
                  ? categories.map((item, i) => {

                    return (
                      <option
                        key={i}
                        value={item._id}
                        selected={
                          productdetail?.parent_category_ids?.find(ids => ids._id == item._id) ? "selected" : ""
                        }
                      >
                        {item.name}
                      </option>
                    );
                  })
                  : ""}
              </select>
            </div>
            <div className="">
              <label htmlFor="">Select Sub Sub Category</label>
              <select
                name="sub_sub_category_ids"
                id="" multiple="multiple"
                className="w-full py-3 text-gray-400 shadow-sm rounded-lg border ps-4 my-3"
              >
                <option value="">Select Sub Sub Category</option>
                {subsubcategories.length > 0
                  ? subsubcategories.map((item, i) => {
                    return (
                      <option
                        key={i}
                        value={item._id}
                        selected={
                          productdetail?.sub_sub_category_ids?.find(value => value._id == item._id)
                            ? "selected"
                            : ""
                        }
                      >
                        {item.name}
                      </option>
                    );
                  })
                  : ""}
              </select>
            </div>
            <div className="">
              <label htmlFor="Ratings">Select Color</label>
              <select
                name="color_ids"
                id=""
                multiple="multiple"
                className="w-full py-3 text-gray-400 shadow-sm rounded-lg border ps-4 my-3"
              >
                <option value="">Select Color</option>
                {color.length > 0
                  ? color.map((item, i) => {
                    return (
                      <option
                        key={i}
                        value={item._id}
                        selected={
                          productdetail?.color_ids?.find(value => value._id == item._id)
                            ? "selected"
                            : ""
                        }
                      >
                        {item.name}
                      </option>
                    );
                  })
                  : ""}
              </select>
            </div>
            <div className="">
              <label htmlFor="Ratings">Is Best Selling</label>
              <select
                name="is_best_selling"
                id=""
                className="w-full py-3 text-gray-400 shadow-sm rounded-lg border ps-4 my-3"
              >
                <option
                  value="1"
                  selected={
                    productdetail.is_best_selling == 1 ? "selected" : ""
                  }
                >
                  Yes
                </option>
                <option
                  value="0"
                  selected={
                    productdetail.is_best_selling == 0 ? "selected" : ""
                  }
                >
                  No
                </option>
              </select>
            </div>
            <div className="">
              <label htmlFor="Ratings">Is Upsell</label>
              <select
                name="is_up_sell"
                id=""
                className="w-full py-3 text-gray-400 shadow-sm rounded-lg border ps-4 my-3"
              >
                <option
                  value="1"
                  selected={productdetail.is_up_sell == 1 ? "selected" : ""}
                >
                  Yes
                </option>
                <option
                  value="0"
                  selected={productdetail.is_up_sell == 0 ? "selected" : ""}
                >
                  No
                </option>
              </select>
            </div>
            <div className="">
              <label htmlFor="Prices">Sell Price</label>
              <input
                type="number"
                defaultValue={productdetail.sell_price} min={1}
                className="w-full py-3 text-gray-400 shadow-sm rounded-lg border ps-4 my-3"
                name="sell_price"
                id=""
              />
            </div>
            <div className="">
              <label htmlFor="Prices">Order</label>
              <input
                type="number" min={1}
                defaultValue={productdetail.order}
                className="w-full py-3 text-gray-400 shadow-sm rounded-lg border ps-4 my-3"
                name="order"
                id=""
              />
            </div>

            <div className="">
              <label htmlFor="Product_Dimension">Product Dimension</label>
              <div className="flex gap-3 items-center">
                <input
                  type="number"
                  defaultValue={productdetail.product_length} min={0}
                  className="w-full py-3 text-gray-400 shadow-sm rounded-lg border ps-4 my-3"
                  name="product_length"
                  id=""
                />
                <p>Length</p>
                <input
                  type="number"
                  defaultValue={productdetail.product_width} min={0}
                  className="w-full py-3 text-gray-400 shadow-sm rounded-lg border ps-4 my-3"
                  name="product_width"
                  id=""
                />
                <p>Width</p>
                <input
                  type="number"
                  defaultValue={productdetail.product_height} min={0}
                  className="w-full py-3 text-gray-400 shadow-sm rounded-lg border ps-4 my-3"
                  name="product_height"
                  id=""
                />
                <p>Height</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-3">
          <label htmlFor="Prices">Short Description</label>
          <input
            type="text"
            defaultValue={productdetail.short_description}
            className="w-full py-4 text-gray-400 shadow-sm rounded-lg border ps-4 my-3"
            name="short_description"
            id=""
          />
        </div>
        <label htmlFor="Description" className="mx-3">
          Long Description
        </label>

        <textarea
          name="long_description"
          id=""
          defaultValue={productdetail.long_description}
          className="border w-[95%] resize-none my-3 mx-3 text-gray-400 shadow-sm rounded-lg ps-4"
          rows={7}
        ></textarea>
        <button
          type="submit"
          className="py-3 px-4 text-lg font-semibold bg-purple-600 rounded-md m-4"
        >
          {id ? "Update" : "Add"} Product
        </button>
      </form>
    </div>
  );
}
