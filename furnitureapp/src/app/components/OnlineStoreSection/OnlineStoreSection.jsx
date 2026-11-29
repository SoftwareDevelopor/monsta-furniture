'use client'
import React, { useEffect, useState } from 'react'
// import Product from '../ProductPage/Product'
import Link from 'next/link'
import { FaHeart, FaRegHeart } from 'react-icons/fa'
import { GrNext, GrPrevious } from 'react-icons/gr'
import axios from 'axios'
import '@/app/assets/css/style.css'
import TopRatedProducts from '../TopRatedProducts/TopRatedProducts'
import BestSellingProducts from '../BestSellingProducts/BestSellingProducts'
import { usePathname } from 'next/navigation'
import { addtocart, deleteCart } from '@/app/slice/CartSlice'
import { useDispatch, useSelector } from 'react-redux'
import { addtowishlist } from '@/app/slice/Wishlist'

export default function OnlineStoreSection({ subsubcateg }) {

    let pathname = usePathname()

    let dispatch = useDispatch()

    let [subcategory, setsubcategory] = useState([])
    let [subsubcategory, setsubsubcategory] = useState([])
    let [categorycheckedvalue, setcategoryCheckedvalue] = useState("");
    let [colors, setcolors] = useState([])
    let [colorcheckedvalue, setcolorCheckedvalue] = useState("");
    let [material, setmaterial] = useState([])
    let [value, setvalue] = useState(1000000)
    let [topratedroducts, settopratedproducts] = useState([])
    let [bestsellingproducts, setbestsellingproducts] = useState([])
    let [productimage, setproductimage] = useState("")
    let [materialcheckedvalue, setmaterialCheckedvalue] = useState("");
    let sliderinput = (e) => {
        setvalue(e.target.value)
    }
    let [products, setproducts] = useState([])
    let [subsubcategproductdetails, setsubsubcategproductdetails] = useState({})
    let [storeproducts, setstoreproducts] = useState([])
    let [totalPages, setTotalPages] = useState(1);
    let [page, setPage] = useState(1);

    useEffect(() => {
        axios.post(`${process.env.base_url}api/website/sub-sub-category/subsubcategoryproducts`, {
            slug: subsubcateg
        }).then((response) => {
            if (response.data.status == true) {
                setsubsubcategproductdetails(response.data._data)
                setproducts(response.data._data.product_ids)
                setproductimage(response.data.imagepath)
            }
            else {
                setsubsubcategproductdetails({})
                setproducts([])
                setproductimage("")
            }
        }).catch(() => {
            setsubsubcategproductdetails({})
            setproducts([])
            setproductimage("")
        })
    }, [subsubcateg])

    useEffect(() => {
        axios.post(`${process.env.base_url}api/website/color/view-color`)
            .then((response) => {
                if (response.data.status == true) {
                    setcolors(response.data._data)
                }
                else {
                    setcolors([])
                }
            }).catch(() => {
                setcolors([])
            })
    }, [])

    useEffect(() => {
        axios.post(`${process.env.base_url}api/website/material/view`)
            .then((response) => {
                if (response.data.status == true) {
                    setmaterial(response.data._data)
                }
                else {
                    setmaterial([])
                }
            }).catch(() => {
                setmaterial([])
            })
    }, [])

    useEffect(() => {
        axios.post(`${process.env.base_url}api/website/sub-category/view-all-sub-categories`)
            .then((response) => {
                if (response.data.status == true) {
                    setsubcategory(response.data._data)
                }
                else {
                    setsubcategory([])
                }
            }).catch(() => {
                setsubcategory([])
            })
    }, [])

    useEffect(() => {
        axios.post(`${process.env.base_url}api/website/sub-sub-category/view-website-sub-sub-category`)
            .then((response) => {
                if (response.data.status == true) {
                    setsubsubcategory(response.data._data)
                }
                else {
                    setsubsubcategory([])
                }
            }).catch(() => {
                setsubsubcategory([])
            })
    }, [])

    useEffect(() => {
        axios.post(`${process.env.base_url}api/website/products/top-rated-products`)
            .then((response) => {
                if (response.data.status == true) {
                    settopratedproducts(response.data._data)
                    setproductimage(response.data.imagePath)
                }
                else {
                    settopratedproducts([])
                }
            }).catch(() => {
                settopratedproducts([])
            })
    }, [])

    useEffect(() => {
        axios.post(`${process.env.base_url}api/website/products/best-selling-products`)
            .then((response) => {
                if (response.data.status == true) {
                    setbestsellingproducts(response.data._data)
                    setproductimage(response.data.imagePath)
                }
                else {
                    setbestsellingproducts([])
                }
            }).catch(() => {
                setbestsellingproducts([])
            })
    }, [])

    let singlecategorycheck = (categorycheckedidvalue) => {
        if (categorycheckedvalue.includes(categorycheckedidvalue)) {
            let filtereddata = categorycheckedvalue.filter((items) => items != categorycheckedidvalue)
            setcategoryCheckedvalue(filtereddata)
        }
        else {
            let d = [...categorycheckedvalue, categorycheckedidvalue]
            setcategoryCheckedvalue(d)
        }
    }
    let singlematerialcheck = (materialcheckedidvalue) => {
        if (materialcheckedvalue.includes(materialcheckedidvalue)) {
            let filtereddata = materialcheckedvalue.filter((items) => items != materialcheckedidvalue)
            setmaterialCheckedvalue(filtereddata)
        }
        else {
            let d = [...materialcheckedvalue, materialcheckedidvalue]
            setmaterialCheckedvalue(d)
        }
    }

    let singlecolorcheck = (colorcheckedidvalue) => {
        if (colorcheckedvalue.includes(colorcheckedidvalue)) {
            let filtereddata = colorcheckedvalue.filter((items) => items != colorcheckedidvalue)
            setcolorCheckedvalue(filtereddata)
        }
        else {
            let d = [...colorcheckedvalue, colorcheckedidvalue]
            setcolorCheckedvalue(d)
        }
    }

    useEffect(() => {
        axios.post(`${process.env.base_url}api/website/products/view-website-products`, {
            sub_sub_category_ids: categorycheckedvalue,
            material_ids: materialcheckedvalue,
            color_ids: colorcheckedvalue,
            sell_price: value,
            page: page,
        }).then((response) => {
            if (response.data.status == true) {
                setstoreproducts(response.data._data)
                setTotalPages(response.data.paggination.total_pages)
                setPage(response.data.paggination.current_page)
                setproductimage(response.data.imagePath)
            }
            else {
                setstoreproducts([])
            }
        }).catch(() => {
            setstoreproducts([])
        })
    }, [categorycheckedvalue, materialcheckedvalue, colorcheckedvalue, value, page])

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

    let addToCart = (imagepath, product) => {
        let { _id, image, name, sell_price,slug,estimate_delivery_days } = product
        let cartobj = {
            imagepath,
            _id,
            name,
            slug,
            estimate_delivery_days,
            image,
            sell_price,
            qty: null
        }
        dispatch(addtocart({ cart: cartobj }))
    }

    let cartitems = useSelector((store) => store.cart.cart)
    let wishlilstcartitem = useSelector((store) => store.wishlist.wishlist)

    let component
    let addToWishlist = (imagepath, product) => {
        let { _id, image, name, sell_price, stocks } = product
        let wishlistcartobj = {
            _id,
            imagepath,
            image,
            name,
            sell_price,
            stocks
        }
        dispatch(addtowishlist({ wishlist: wishlistcartobj }))
    }

    if (pathname.includes('/best-selling')) {
        component = (
            <BestSellingProducts bestsellingproducts={bestsellingproducts} productimage={productimage} />
        )
    }
    else if (pathname.includes('/top-rated')) {
        component = (
            <TopRatedProducts topratedroducts={topratedroducts} productimage={productimage} />
        )
    }
    else {

        component = (
            <div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-center gap-5 p-5">
                    {
                        products && products.length > 0 ?
                            products.map((item) => {
                                return (
                                    <div key={item._id} className="w-full bg-neutral-primary-soft rounded-sm shadow-md">
                                        <Link href={`/product-details/${item.slug}`}>
                                            <img className="rounded-base w-full" src={productimage + item.image} alt="product image" />
                                        </Link>
                                        <div className='p-2 mt-3 flex flex-col gap-3 items-center'>
                                            <h2 className='text-gray-500'>{subsubcategproductdetails?.name}</h2>
                                            <Link href={`/product-details/${item.slug}`}>
                                                <h5 className="text-lg text-heading font-bold tracking-tight">{item?.name}</h5>
                                            </Link>
                                            <div className="w-[90%] m-1.5 border h-0.5 border-gray-200"></div>
                                            <div className="flex items-center gap-5 mt-2">
                                                <span className="text-lg text-heading line-through font-semibold">Rs. {item.actual_price}</span>
                                                <span className="text-xl text-[#ca9578] font-bold text-heading">Rs. {item.sell_price}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <div className="lg:w-[40px] w-[25px] lg:h-[40px] h-[25px] flex justify-center items-center rounded-sm">
                                                    {
                                                        wishlilstcartitem.find((v) => v._id == item._id) ?
                                                            <FaHeart className='text-2xl text-red-600' />
                                                            :
                                                            <FaRegHeart onClick={() => addToWishlist(productimage, item)} className='text-2xl text-black' />
                                                    }
                                                </div>

                                                {
                                                    cartitems.find((cartitem) => cartitem._id == item._id) ?
                                                        <button onClick={() => dispatch(deleteCart({ _id: item._id }))} type="button" className='bg-red-600 text-xl px-4 py-2 rounded-sm text-white'>Delete Cart Item</button>
                                                        :
                                                        <button onClick={() => addToCart(productimage, item)} type="button" className='bg-gray-400 text-xl px-4 py-2 rounded-sm'>Add To Cart</button>
                                                }
                                            </div>
                                        </div>
                                    </div>
                                )
                            })
                            :
                            storeproducts && storeproducts.length > 0 &&
                            storeproducts.map((storeproduct) => {
                                return (
                                    <div key={storeproduct._id} class="w-full bg-neutral-primary-soft rounded-sm shadow-md">
                                        <Link href={`/product-details/${storeproduct.slug}`}>
                                            <img className="rounded-base w-full  " src={productimage + storeproduct.image} alt="product image" />
                                        </Link>
                                        <div className='p-2 mt-3 flex flex-col gap-3 items-center'>
                                            <h2 className='text-gray-500'>{storeproduct?.sub_sub_category_ids?.map(subsubitem => subsubitem.name)}</h2>
                                            <Link href={`/product-details/${storeproduct.slug}`}>
                                                <h5 className="text-lg text-heading font-bold tracking-tight">{storeproduct?.name}</h5>
                                            </Link>
                                            <div className="w-[90%] m-1.5 border h-0.5 border-gray-200"></div>
                                            <div className="flex items-center gap-5 mt-2">
                                                <span className="text-lg text-heading line-through font-semibold">Rs. {storeproduct.actual_price}</span>
                                                <span className="text-xl text-[#ca9578] font-bold text-heading">Rs. {storeproduct.sell_price}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <div className="lg:w-[40px] lg:h-[40px] w-[25px] h-[25px] flex justify-center items-center rounded-sm">
                                                    {
                                                        wishlilstcartitem.find((v) => v._id == storeproduct._id) ?
                                                            <FaHeart className='text-2xl text-red-600' />
                                                            :
                                                            <FaRegHeart onClick={() => addToWishlist(productimage, storeproduct)} className='text-2xl text-black' />
                                                    }
                                                </div>

                                                {
                                                    cartitems.find((cartitem) => cartitem._id == storeproduct._id) ?
                                                        <button type="button" onClick={() => deleteCart({ _id: storeproduct._id })} className='bg-red-600 text-xl px-4 py-2 rounded-sm text-white'>Delete Cart Item</button>
                                                        :
                                                        <button type="button" onClick={() => addToCart(productimage, storeproduct)} className='bg-gray-400 text-xl px-4 py-2 rounded-sm'>Add To Cart</button>
                                                }
                                            </div>
                                        </div>
                                    </div>
                                )
                            })
                    }
                </div>
                {
                    storeproducts && storeproducts.length > 0 && (!products || products.length == 0) ?
                        (
                            <div className="flex flex-col items-center justify-center gap-3 mt-7 mx-auto">
                                <div className="flex items-center justify-center gap-3">
                                    <button
                                        onClick={handlePrev}
                                        className="p-2 flex gap-2 items-center text-white text-md font-bold bg-[#1b1f4d] rounded-lg border cursor-pointer "
                                    >
                                        <GrPrevious /> Prev
                                    </button>
                                    <button className="w-8 h-8 border-[0.5px] rounded-lg group hover:bg-[#4d228d] hover:border-0">
                                        {page}
                                    </button>
                                    <button
                                        onClick={handleNext}
                                        className="p-2 bg-[#1b1f4d] text-white text-md font-bold rounded-lg flex items-center gap-2 border"
                                    >
                                        Next <GrNext className="text-white text-md font-bold" />
                                    </button>
                                </div>
                                <div className="text-center  mb-8">
                                    Page {page} of {totalPages}
                                </div>
                            </div>
                        )
                        :
                        (
                            ""
                        )
                }
            </div >
        )
    }

    return (

        <section className="max-w-[1320px] mx-auto grid bg-white grid-cols-1 md:grid-cols-[20%_auto] flex-wrap-reverse p-3 gap-3 text-black">
            <div className="flex flex-col ">
                <div className='h-[500px] border-b overflow-y-scroll border-b-gray-200 mb-[30px] scrollprop'>
                    <h1 className='text-2xl font-bold'>Categories</h1>

                    {
                        subcategory.length > 0 &&
                        subcategory.map((items, index) => {
                            let getallsubsubcate = subsubcategory.filter((subsubcat) => subsubcat?.parent_category_id?._id == items?.parent_category_id && subsubcat?.sub_category_id?._id == items?._id)

                            return (
                                <>

                                    <p className='my-5 text-xl font-semibold'>{items.name}</p>

                                    {
                                        getallsubsubcate.map((subsub, id) => {
                                            return (
                                                <div key={id} className='flex items-center gap-3 mb-3 pb-4 text-lg'>
                                                    <input onChange={() => singlecategorycheck(subsub._id)} type="checkbox" name="" id="" className='w-[17px] h-[17px]' />
                                                    <p>{subsub.name}</p>
                                                </div>
                                            )
                                        })
                                    }
                                </>
                            )
                        })
                    }

                </div>
                <div className="mb-[30px]">
                    <h1 className='text-2xl font-bold'>Materials</h1>

                    {

                        material.length > 0 &&
                        material.map((item, i) => {
                            return (

                                <div key={i} className='flex items-center gap-3 my-4 text-lg'>
                                    <input type="checkbox" onChange={() => singlematerialcheck(item._id)} name="" id="" className='w-[17px] h-[17px]' />
                                    <p>{item.name}</p>
                                </div>
                            )
                        })
                    }

                </div>
                <div className="mb-[30px]">
                    <h1 className='text-2xl font-bold'>Colors</h1>


                    {
                        colors.length > 0 &&
                        colors.map((item, index) => {
                            return (
                                <div key={index} className='flex items-center gap-3 my-4 text-lg'>
                                    <input type="checkbox" onChange={() => singlecolorcheck(item._id)} name="" id="" className='w-[17px] h-[17px]' />
                                    <p>{item.name}</p>
                                </div>
                            )
                        })
                    }

                </div>
                <div className="mb-[30px]">

                    <h1 className='text-2xl font-bold '>Filter By Price Range</h1>
                    <div>
                        <input onInput={sliderinput} type="range" name="progressinput" className='w-full text-[#c09578] rounded-full h-1.5 my-[30px] bg-[#c09578] progressbar' id="movingProgress" min={0} max={100000} />
                        <p className='text-lg font-sans'>Rs. 0 - Rs. {value} </p>
                    </div>

                </div>
            </div>

            {component}

        </section>
    )
}
