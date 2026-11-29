'use client'
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addtoaddress } from '@/app/slice/Address'
import axios from 'axios'
import { useRazorpay } from "react-razorpay";
import { toast } from 'react-toastify'
import { deleteAllProductInCart } from '@/app/slice/CartSlice'

export default function CheckoutListingComponents({ count, setcount }) {
    const [sameasbilling, setsameasbilling] = useState(false)
    const cartobject = useSelector((store) => store.cart.cart)
    const { error, isLoading, Razorpay } = useRazorpay();
    const token = useSelector((state) => state.userdetails.token)
    const dispatch = useDispatch()

    let sum = 0
    for (let i = 0; i < cartobject.length; i++) {
        sum = sum + (cartobject[i].qty * cartobject[i].sell_price)
    }
    const shipping = cartobject.length > 0 ? 500 : 0; // Fixed shipping cost
    const tax = sum * 0.13; // 13% tax
    const discount = 0
    const total = (sum + shipping + tax) - discount;

    const buynow = (e) => {
        e.preventDefault()
        axios.post(`${process.env.base_url}api/website/order/order-placed`, {
            billing_address: {
                billing_name: e.target.billing_name.value,
                billing_email: e.target.billing_email.value,
                billing_mobile_number: e.target.billing_mobile_number.value,
                billing_city: e.target.billing_city.value,
                billing_state: e.target.billing_state.value,
                billing_area_flat_or_house_number: e.target.billing_area_flat_or_house_number.value,
                billing_country: e.target.billing_country.value,
            },
            shipping_address: {
                shipping_name: sameasbilling ? e.target.billing_name.value : e.target.shipping_name.value,
                shipping_mobile_number: sameasbilling ? e.target.billing_mobile_number.value : e.target.shipping_mobile_number.value,
                shipping_city: sameasbilling ? e.target.billing_city.value : e.target.shipping_city.value,
                shipping_pin_code: e.target.shipping_pin_code.value || null,
                shipping_state: sameasbilling ? e.target.billing_state.value : e.target.shipping_state.value,
                shipping_country: sameasbilling ? e.target.billing_country.value : e.target.shipping_country.value,
                shipping_area_flat_or_house_number: sameasbilling ?  e.target.billing_area_flat_or_house_number.value : e.target.shipping_area_flat_or_house_number.value
            },
            product_info: cartobject,
            total_amount: sum,
            discount_amount: discount,
            net_amount: total,
        }, {
            headers: {
                'authorization': `Bearer ${token}`
            }
        }).then((response) => {
            if (response.data.status == true) {
                dispatch(addtoaddress({ address: response.data._data.billing_address }))
                handlePayment(response.data.orderInfo.id, response.data.orderInfo.amount)
            }
            else {
                toast.error(response.data.msg)
            }
        }).catch(() => {
            toast.error("Something went wrong...!")
        })
    }
    const handlePayment = (id, amount) => {
        const options = {
            key: "rzp_test_TuxJOzcoXzY50o",
            amount: amount, // Amount in paise
            currency: "INR",
            name: "Monsta Furniture Company",
            description: "Test Transaction",
            order_id: id, // Generate order_id on server
            show_address: false,
            handler: (response) => {
                toast.success("Payment done successfull...!")
                dispatch(deleteAllProductInCart())
                orderstatuschange(response.razorpay_payment_id, response.razorpay_order_id)
                // console.log(response.razorpay_payment_id, razorpay_order_id);
            },
            prefill: {
                name: "John Doe",
                email: "john.doe@gmail.com",
                contact: "9999999999",
            },
            theme: {
                color: "#F37254",
            },
        };

        const razorpayInstance = new Razorpay(options);

        // Listen for payment failures
        razorpayInstance.on('payment.failed', function (response) {

            orderstatuschange(response.error.metadata.payment_id, response.error.metadata.order_id)
        });

        razorpayInstance.open();
    };

    let orderstatuschange = (payment_id, order_id) => {
        axios.post(`${process.env.base_url}api/website/order/change-order-status`, {
            payment_id: payment_id,
            order_id: order_id
        }).then((response) => {
            if (response.data.status == true) {
                toast.success(response.data.msg)
            }
            else {
                toast.error(response.data.msg)
            }
        }).catch(() => {
            toast.error("Something went wrong...!")
        })
    }

    return (
        <div className='text-black'>
            <div className="bg-[#212121] w-full shadow-sm">
                <h1 className='text-xl font-bold p-3 text-white'>
                    {count === 1 ? "Billing Address Information" : count === 2 ? "Shipping Address Information" : "Ordered Products"}
                </h1>
            </div>

            <form onSubmit={buynow}>
                {/* STEP 1: BILLING (Sirf CSS se hide/show hoga, unmount nahi hoga) */}
                <div className={count === 1 ? "block" : "hidden"}>
                    <div className="grid md:grid-cols-2 grid-cols-1 gap-3 pt-3">
                        <div>
                            <label>Billing Name</label>
                            <input type="text" name='billing_name' className='w-full py-2 ps-3 border mt-2' />
                        </div>
                        <div>
                            <label>Billing Email</label>
                            <input type="email" name='billing_email' className='w-full py-2 ps-3 border mt-2' />
                        </div>
                    </div>

                    <div className="grid md:grid-cols-3 grid-cols-1 gap-3 pt-3">
                        <div>
                            <label>Billing Mobile Number</label>
                            <input type="tel" name='billing_mobile_number' className='w-full py-2 ps-3 border mt-2' />
                        </div>
                        <div>
                            <label>Billing City</label>
                            <input type="text" name='billing_city' className='w-full py-2 border mt-2 ps-3' />
                        </div>
                        <div>
                            <label>Billing PIN Code</label>
                            <input type="text" name='billing_city' className='w-full py-2 border mt-2 ps-3' />
                        </div>
                    </div>

                    <div className="pt-3">
                        <label>Area, Locality, Flat No., House No., Along Road</label>
                        <input type="text" name='billing_area_flat_or_house_number' className='w-full py-2 border mt-2 ps-3' />
                    </div>

                    <div className="grid md:grid-cols-2 grid-cols-1 gap-3 pt-3">
                        <div>
                            <label>Billing State</label>
                            <input type="text" name='billing_state' className='w-full py-2 border mt-2 ps-3' />
                        </div>
                        <div>
                            <label>Billing Country</label>
                            <input type="text" name='billing_country' className='w-full py-2 border mt-2 ps-3' />
                        </div>
                    </div>

                    <div className="flex gap-2 items-center text-red-600 py-2">
                        <input
                            type="checkbox"
                            className='border w-[15px] h-[15px]'
                            onChange={(e) => setsameasbilling(e.target.checked)}
                        />
                        <h2>Same as for Shipping Address</h2>
                    </div>
                </div>

                {/* STEP 2: SHIPPING */}
                <div className={count === 2 ? "block" : "hidden"}>
                    <div className="grid md:grid-cols-2 grid-cols-1 gap-3 pt-3">
                        <div>
                            <label>Shipping Name</label>
                            <input type="text" name='shipping_name' className='w-full py-2 border mt-2 ps-3' />
                        </div>
                        <div>
                            <label>Shipping Mobile Number</label>
                            <input type="tel" name='shipping_mobile_number' className='w-full py-2 border mt-2 ps-3' />
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 grid-cols-1 gap-3 pt-3">

                        <div>
                            <label>Shipping PIN Code</label>
                            <input type='number' name='shipping_pin_code' className='w-full py-2 border mt-2 ps-3' />
                        </div>

                        <div>
                            <label>Shipping City</label>
                            <input type="text" name='shipping_city' className='w-full py-2 border mt-2 ps-3' />
                        </div>
                    </div>
                    <div className='mt-3'>
                        <label>Area, Locality, Flat No., House No., Along Road</label>
                        <input type="text" name='shipping_area_flat_or_house_number' className='w-full ps-3 py-2 border mt-2' />
                    </div>

                    <div className="grid md:grid-cols-2 grid-cols-1 gap-3 pt-3">
                        <div>
                            <label>Shipping State</label>
                            <input type="text" name='shipping_state' className='w-full py-2 border mt-2 ps-3' />
                        </div>
                        <div>
                            <label>Shipping Country</label>
                            <input type="text" name='shipping_country' className='w-full py-2 border mt-2 ps-3' />
                        </div>
                    </div>
                </div>

                {/* STEP 3: ORDERED PRODUCTS */}
                {count === 3 && (
                    <div className="overflow-x-auto shadow-xs rounded-sm border my-[25px]">
                        <table className="w-full text-sm text-left">
                            <thead className="text-lg bg-neutral-400 text-white">
                                <tr>
                                    <th className='px-6 py-3 font-medium'>Image</th>
                                    <th className="px-6 py-3 font-medium">Product name</th>
                                    <th className="px-6 py-3 font-medium">Quantity</th>
                                    <th className="px-6 py-3 font-medium">Selling Price</th>
                                    <th className="px-6 py-3 font-medium">Total Price</th>
                                </tr>
                            </thead>
                            <tbody>
                                {cartobject.map((item, i) => (
                                    <tr key={i} className="border-t">
                                        <td className='px-6 py-4'>
                                            <img src={item?.imagepath + item?.image} alt="" className='w-[100px]' />
                                        </td>
                                        <td className="px-6 py-4 font-medium">{item.name}</td>
                                        <td className="px-6 py-4">{item.qty}</td>
                                        <td className="px-6 py-4">{item.sell_price}</td>
                                        <td className="px-6 py-4">{item.qty * item.sell_price}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* BUTTONS */}
                <div className="flex gap-2 py-3 justify-end">
                    {count > 1 && (
                        <button type="button" className='py-3 px-6 bg-gray-500 text-white cursor-pointer' onClick={() => setcount(count === 3 && sameasbilling ? 1 : count - 1)}>
                            Back
                        </button>
                    )}

                    {count === 1 && (
                        <button type="button" className='py-3 px-[25px] bg-[#c09578] text-white rounded-sm cursor-pointer' onClick={() => setcount(sameasbilling ? 3 : 2)}>
                            Proceed to Shipping
                        </button>
                    )}

                    {count === 2 && (
                        <button type="button" className='py-3 px-[25px] bg-[#c09578] text-white rounded-sm cursor-pointer' onClick={() => setcount(3)}>
                            Proceed to Ordered Products
                        </button>
                    )}

                    {count === 3 && (
                        <button type="submit" className='py-2 px-5 rounded-sm bg-[#c46327fa] cursor-pointer text-white font-medium font-serif'>
                            Buy Now
                        </button>
                    )}
                </div>
            </form>
        </div>
    )
}