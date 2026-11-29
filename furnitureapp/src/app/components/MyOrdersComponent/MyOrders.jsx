'use client'
import axios from 'axios'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'

export default function MyOrders() {

    let [orderproducts, setorderproducts] = useState([])
    let [order, setorder] = useState({})

    let token = useSelector((state) => {
        return state.userdetails.token
    })

    useEffect(() => {
        axios.post(`${process.env.base_url}api/website/order/view-orders`, {}, {
            headers: {
                'authorization': `Bearer ${token}`
            }
        }).then((response) => {
            if (response.data.status == true) {
                setorderproducts(response.data._data.product_info)
                setorder(response.data._data)
            }
            else {
                toast.info(response.data.msg)
            }
        }).catch(() => {
            toast.error("Something went wrong...!")
        })
    }, [token])

    return (
            <div className="text-black" id="order">
                <table className="min-w-full bg-white my-3">
                    <thead >
                        <tr className="bg-[#f2f2f2]">
                            <th className="border-b text-center p-4">Image</th>
                            <th className="border-b text-center p-4">Ordered Product</th>
                            <th className="border-b text-center p-4">Product Quantity</th>
                            <th className="border-b text-center p-4">Date</th>
                            <th className="border-b text-center p-4">Status</th>
                            <th className="border-b text-center p-4">Total</th>
                        </tr>
                    </thead>
                    <tbody >
                        {
                            orderproducts || orderproducts.length > 0 ?
                                orderproducts.map((items) => {
                                    console.log(items)
                                    return (
                                        <tr key={order.order_number} className="border-b text-center">
                                            <td className="p-4">
                                                <Link href={`/product-details/${items?.slug}`}>
                                                    <img src={items?.imagepath + items?.image} alt="" className="w-[100px]" />
                                                </Link>
                                            </td>
                                            <td className="p-5">
                                                <Link href={`/product-details/${items?.slug}`}>
                                                    {items?.name}
                                                </Link>
                                            </td>
                                            <td className="p-5">{items?.qty}  </td>
                                            <td className="p-5">{new Date(order?.order_date).toLocaleDateString()}</td>
                                            <td className="p-5">{order?.order_status == 2 ? 'Order Placed' : order?.order_status == 3 ? 'Order Cancelled' : order?.order_status == 4 ? "Ready to Shipment" : order?.order_status == 5 ? "Shipped" : order?.order_status == 6 ? "Ready to Dispatch" : order?.order_status == 7 ? "Dispatched" : order?.order_status == 8 ? "Order Recieved" : "Order InProgress"}</td>
                                            <td className="p-5">Rs.{items?.sell_price * items?.qty}</td>
                                        </tr>
                                    )
                                })
                                :
                                ""
                        }
                    </tbody>
                </table>
            </div>
    
    )
}
