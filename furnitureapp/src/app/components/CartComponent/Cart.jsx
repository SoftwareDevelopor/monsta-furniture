"use client";
import { increaseQty, deleteCart, decreaseQty } from "@/app/slice/CartSlice";
import Link from "next/link";
import React, { useState } from "react";
import { CiSquareMinus, CiSquarePlus } from "react-icons/ci";
import { RiDeleteBin6Fill } from "react-icons/ri";
import { useDispatch, useSelector } from "react-redux";

export default function Cart() {
  let cartitems = useSelector((store) => {
    return store.cart.cart
  });

  let dispatch = useDispatch()

  // Calculate totals
  let sum=0
  for(let i=0;i < cartitems.length;i++){
    sum=sum + (cartitems[i].qty * cartitems[i].sell_price)
  }
  const shipping = cartitems.length > 0 ? 500 : 0; // Fixed shipping cost
  const tax = sum * 0.13; // 13% tax
  const discount= 0
  const total = (sum + shipping + tax) - discount;

  return (
    <>
      <div className="w-full py-8 bg-white">
        <div className="max-w-[1320px] mx-auto px-4">
          <h1 className="text-3xl font-semibold text-center text-black">
            Shopping Cart
          </h1>
          <nav
            className="flex justify-center items-center border-b py-3"
            aria-label="Breadcrumb"
          >
            <ol className="inline-flex items-center space-x-2 rtl:space-x-reverse">
              <li className="inline-flex items-center">
                <Link
                  href="/"
                  className="inline-flex items-center text-sm font-medium text-gray-700 hover:text-[#c09578] dark:text-gray-400"
                >
                  Home
                </Link>
              </li>
              <li>
                <div className="flex items-center">
                  <svg
                    className="rtl:rotate-180 w-3 h-3 text-gray-400"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 6 10"
                  >
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="m1 9 4-4-4-4"
                    />
                  </svg>
                  <a
                    href="#"
                    className="text-sm font-medium ms-2 text-[#c09578]"
                  >
                    Shopping Cart
                  </a>
                </div>
              </li>
            </ol>
          </nav>

          {cartitems.length === 0 ? (
            <div className="text-center py-12">
              <h2 className="text-2xl font-semibold text-gray-600 mb-4">Your cart is empty</h2>
              <p className="text-gray-500 mb-6">Looks like you haven't added any items to your cart yet.</p>
              <Link
                href="/online-store"
                className="inline-block bg-[#c09578] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#a37e62] transition duration-300"
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-8 mt-8">
              <div className="lg:col-span-2">
                <table className="w-full text-sm text-center rtl:text-right border text-black">
                  <thead className="text-xs uppercase bg-gray-300 ">
                    <tr>
                      <th scope="col" className=" border p-4 text-center">
                        Delete
                      </th>
                      <th scope="col" className=" border p-4 text-center">
                        Image
                      </th>
                      <th scope="col" className=" border p-2 text-center">
                        Product
                      </th>
                      <th scope="col" className=" border p-4 text-center">
                        Price
                      </th>
                      <th scope="col" className=" border p-4 text-center">
                        Quantity
                      </th>
                      <th scope="col" className=" border p-4 text-center">
                        Total
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {cartitems.map((items) => {
                      return (
                        <tr key={items._id} className="bg-white text-center border">
                          <td
                            scope="col"
                            className=" flex items-center justify-center"
                          >
                            <RiDeleteBin6Fill className="text-red-500 text-2xl cursor-pointer" onClick={() => dispatch(deleteCart({ _id: items._id }))} />
                          </td>
                          <td scope="col" className="border p-2 text-center">
                            <img
                              src={items.imagepath + items.image}
                              alt={items.image} title={items.image}
                              className="max-w-[120px] mx-auto"
                            />
                          </td>
                          <td scope="col" className="border-e p-1 text-center">
                            {items.name}
                          </td>
                          <td scope="col" className="border-e p-2 text-center">
                            Rs. {items.sell_price}
                          </td>
                          <td scope="col" className="p-4.5 border-e flex items-center gap-4 justify-center">
                            <div className="w-[35px] h-[35px] border rounded-sm flex justify-center items-center">{items.qty}</div>
                            <div className="flex flex-col">
                              <span onClick={() => dispatch(increaseQty({ _id: items._id, qty: items.qty ? items.qty : 1 }))}><CiSquarePlus className="text-3xl " /></span>
                              <span onClick={()=>dispatch(decreaseQty({_id:items._id,qty: items.qty}))}><CiSquareMinus className="text-3xl" /></span>
                            </div>
                          </td>
                          <td scope="col" className=" p-2 text-center">
                            Rs. {items.sell_price * items.qty}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
                <h1 className="text-red-700 py-5 text-justify text-lg font-semibold">
                    You have to keep those products here in Cart that you want to buy them. Otherwise delete them.
                </h1>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                
                <div className="bg-white border border-gray-200 rounded-lg p-6 sticky top-4">
                  <h2 className="text-xl font-semibold text-black mb-6">Order Summary</h2>

                  {/* Totals */}
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Subtotal:</span>
                      <span className="text-gray-900">Rs. {sum}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Shipping:</span>
                      <span className="text-gray-900">Rs. {shipping}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Tax:</span>
                      <span className="text-gray-900">Rs. {tax}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Discount:</span>
                      <span className="text-gray-900">Rs. {discount}</span>
                    </div>
                    <div className="flex justify-between text-lg font-semibold border-t pt-3">
                      <span className="text-gray-900">Total:</span>
                      <span className="text-[#c09578]">Rs. {total}</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-6 space-y-3">
                    <Link
                      href="/checkout"
                      className="block w-full bg-[#c09578] text-white py-3 px-4 rounded-lg font-medium hover:bg-[#a37e62] transition duration-300 text-center"
                    >
                      Proceed to Checkout
                    </Link>
                    <Link
                      href="/online-store"
                      className="block w-full bg-gray-200 text-gray-800 py-3 px-4 rounded-lg font-medium hover:bg-gray-300 transition duration-300 text-center"
                    >
                      Continue Shopping
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
