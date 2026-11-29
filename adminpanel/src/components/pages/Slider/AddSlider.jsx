import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { toast } from 'react-toastify'

export default function AddSlider() {

    let { id } = useParams()

    let [image, setimage] = useState("")
    let [preview, setpreview] = useState("")
    let router = useNavigate()
    let [sliderdetail, setsliderdetails] = useState({})
    let [imagepath, setimagepath] = useState("")

    let handleImageUpload = (e) => {
        if (e.target.files[0].size <= 1000000) {
            setimage(e.target.files[0])
        }
        else {
            setimage("")
        }
        setpreview(URL.createObjectURL(e.target.files[0]))
    }

    useEffect(() => {
        axios.post("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/slider/details-slider", {
            id: id
        })
            .then((response) => {
                if (response.data.status == true) {
                    toast.success(response.data.msg)
                    setsliderdetails(response.data._data)
                    setimagepath(response.data.imagepath)
                }
                else {
                    toast.info(response.data.msg)
                }
            }).catch(() => {
                toast.error("Something went wrong..!")
            })
    }, [id, router])

    var apiurl
    if (id) {
        apiurl = `https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/slider/update-slider/${id}`
    }
    else {
        apiurl = "https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/slider/create-slider"
    }

    let handleSliderSubmit = (e) => {
        e.preventDefault()
        if (image) {
            axios.post(apiurl, e.target)
                .then((response) => {
                    if (response.data.status == true) {
                        toast.success(response.data.msg)
                        router('/Slider/view')
                    }
                    else {
                        toast.info(response.data.msg)
                    }
                    console.log(response.data)
                }).catch(() => {
                    toast.error("Somethig went wrong...!")
                })
        }
        else {
            alert("Image Size must be less than 1MB. Please decrease the image size. Then Upload it...!")
        }
    }

    return (
        <div>
            <h3 className='text-lg border-b border-gray-400 py-3 mb-3'>Home/
                <Link to="/slider/add" className='text-blue-500 hover:text-blue-700'>Slider</Link>
                <span>{id ? "/Update" : "/Add"}</span>
            </h3>

            <div className='mx-9 border border-black rounded-lg my-9'>
                <div className='bg-gray-200 rounded-lg border-b py-4 px-4'>
                    <h2 className='text-3xl font-semibold'>{id ? "Update" : "Add"} Slider
                    </h2>
                </div>

                <form className="grid grid-cols-[40%_auto] p-3 gap-3" onSubmit={handleSliderSubmit}>
                    <div className="">
                        <label htmlFor="slider-image">Choose Slider Image</label>
                        <div class="flex items-center justify-center w-full my-3">
                            <label for="dropzone-file" class="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500">
                                <div class="flex flex-col items-center justify-center pt-5 pb-6">
                                    <svg class="w-8 h-8 mb-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
                                        <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2" />
                                    </svg>
                                    <p class="mb-2 text-sm text-gray-500 dark:text-gray-400">Click to upload
                                    </p>
                                    <p className='text-2xl font-semibold'> Drag and Drop</p>
                                </div>
                                <input id="dropzone-file" onChange={handleImageUpload} type="file" name='image' class="hidden" />
                            </label>
                        </div>
                        {
                            preview ?
                                <img src={preview} alt={image.name} srcSet="" title={image.name} className='' />
                                :
                                id &&
                                <img src={imagepath + sliderdetail?.image} alt={sliderdetail?.image} title={sliderdetail?.image} />
                        }
                    </div>

                    <div className="">
                        <div className="">
                            <label htmlFor="title">Title</label>
                            <input type="text" name="title" className='w-full py-3 text-gray-400 shadow-sm rounded-lg border ps-4 my-3' id="" placeholder='Title' defaultValue={sliderdetail?.title} />
                        </div>
                        <div className="">
                            <label htmlFor="Order">Order</label>
                            <input type="number" className='w-full py-3 text-gray-400 shadow-sm rounded-lg border ps-4 my-3' name="order" id="" placeholder='Order' defaultValue={sliderdetail?.order} />
                        </div>
                    </div>

                    <button type="submit" className='py-3 text-center w-[200px] text-lg font-semibold bg-purple-600 rounded-md'>{id ? "Update" : "Add"} Why Choose Us</button>
                </form>

            </div>
        </div>
    )
}
