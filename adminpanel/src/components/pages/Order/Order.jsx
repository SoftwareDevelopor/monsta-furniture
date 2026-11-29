import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { toast } from 'react-toastify'

export default function Order() {

    let [orders, setorders] = useState([])

    useEffect(() => {
        axios.post("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/order/view-orders")
            .then((response) => {
                if (response.data.status == true) {
                    toast.success(response.data.msg)
                    setorders(response.data._data)
                }
                else {
                    toast.info(response.data.msg)
                }
            }).catch(() => {
                toast.error("Something went wrong...!")
            })
    }, [])
    let changeStatus=(id,status)=>{
        axios.post("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/order/change-order-status",{
            order_id:id,
            order_status:status
        }).then((response)=>{
            if(response.data.status==true){
                toast.success(response.data.msg)
            }
            else{
                toast.info(response.data.msg)
            }
        }).catch(()=>{
            toast.error("Something went wrong...!")
        })
    }
    return (
        <div className='p-1.5'>
            <h3 className='text-lg border-b border-gray-400 py-3 mb-3'>Home/
                <Link to="/orders/orders" className='text-blue-500 hover:text-blue-700'>Orders</Link>
            </h3>
            <table class="w-full text-sm border text-gray-500 dark:text-gray-400">
                <thead class="text-center text-sm text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-200">
                    <tr>
                        <th scope="col" class=" py-3">
                            S.No.
                        </th>
                        <th class=" py-3 text-wrap" scope='col'>
                            Order ID/Payment ID
                        </th>
                        <th scope="col" class=" py-3">
                            Users
                        </th>
                        <th scope="col" class=" py-3">
                            Order Products
                        </th>
                        <th scope="col" class=" py-3">
                            Total Price
                        </th>
                        <th scope="col" class=" py-3">
                            Order Date
                        </th>
                        <th scope="col" class=" py-3">
                            Order Status
                        </th>
                        <th scope="col" class=" py-3">
                            <button type="button">ACTION</button>
                        </th>
                    </tr>
                </thead>
                <tbody >
                    {
                        orders || orders.length > 0 ?
                            orders.map((items) => {
                                return (
                                    <tr key={items._id} className='bg-white text-center dark:text-gray-600 text-sm'>
                                        <td scope='col' className='py-2'>{items.order_number}</td>
                                        <td scope='col' className='py-2'>{items.order_id}/{items.payment_id}</td>
                                        <td scope='col' className='py-2'>{items.user_id.name}</td>
                                        <td scope='col' className='py-2'>
                                            {
                                                items?.product_info.map((product) => {
                                                    return (
                                                        <div className="flex flex-col gap-1.5 items-center">
                                                            <h1 key={product._id} className=''>{product.name} &times; {product.qty}</h1>
                                                        </div>
                                                    )
                                                })
                                            }
                                        </td>
                                        <td scope='col' className='py-2'>Rs. {items.net_amount}</td>
                                        <td scope='col' className='py-2'>{new Date(items.order_date).toLocaleDateString()}</td>
                                        <td scope='col' className='py-2'>{items.order_status == 1 ? "Order InProcess" : items.order_status == 2 ? "Order Placed" : ""}</td>
                                        <td scope='col' className='py-1'>
                                            <form action="" onSubmit={(e)=>{e.preventDefault(),changeStatus(items.order_id,e.target.order_status.value)}} className='flex flex-col gap-1 items-center'>
                                                <select name="order_status" id="" className='border p-1 rounded-md'>
                                                    <option value="4">Ready To Shipment</option>
                                                    <option value="5">Shipped</option>
                                                    <option value="6">Ready To Dispatch</option>
                                                    <option value="7">Dispatched</option>
                                                    <option value="8">Order Recieved</option>
                                                </select>
                                                <button type="submit" className='border p-1 rounded-sm '>Change Status</button>
                                            </form>
                                        </td>
                                    </tr>
                                )
                            })
                            :

                            <td colSpan={7} className="text-center">
                                No any Sub Sub Categories
                            </td>
                    }
                </tbody>
            </table>

            {/* <div className="grid col border border-black rounded-lg my-9">
                <h1 className='w-full bg-gray-200 py-4 ps-3 border-b'>Order's Lists</h1>
                <div className="grid grid-cols-9 justify-between items-center p-3 text-center">
                    <h1>S.No.</h1>
                    <h1>ORDER ID</h1>
                    <h1>NAME</h1>
                    <h1>QUANTITY</h1>
                    <h1>PRICE</h1>
                    <h1>DATE</h1>
                    <h1>STATUS</h1>
                    <h1>VIEW</h1>
                </div>
                <div className="grid grid-cols-9 justify-between items-center p-3 text-center"> 
                    <input type="checkbox" name="" id="" />
                    <h1>1</h1>
                    <h1>Frank01</h1>
                    <h1>Roshan Chaurasia</h1>
                    <h1>2</h1>
                    <h1>&#x20B9;3500</h1>
                    <h1>10/06/2024</h1>
                    <h1>Processing..</h1>
                    <h1>
                        <button type="button" className='py-4 px-8 rounded-4xl border border-gray-300 '>View</button>
                    </h1>
                </div>
            </div> */}
        </div>
    )
}
