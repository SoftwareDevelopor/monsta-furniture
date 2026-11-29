import axios from 'axios';
import React, { useContext, useState } from 'react';

import { toast } from 'react-toastify';
import { usercontext } from '../../../MainContext';
import { Link, useNavigate } from 'react-router';

export default function ResetPassword() {
    const [showPassword, setShowPassword] = useState(false);


    let route=useNavigate()

    let { token } = useContext(usercontext)

    let handleSubmit = (e) => {
        e.preventDefault();
        axios.post("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/user/reset-password", e.target, {
            headers: {
                'authorization': `Bearer ${token}`
            }
        })
            .then((response) => {
                if (response.data.status == true) {
                    toast.success(response.data.msg)
                    route('/login')   
                }
                else {
                    toast.info(response.data.msg)
                }
                e.target.reset()
            })
            .catch(() => {
                toast.error("Something went wrong...!")
                e.target.reset()
            }
            )
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-xl shadow-lg border border-gray-100">
                <div>
                    <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                        Set new password
                    </h2>
                    <p className="mt-2 text-center text-sm text-gray-600">
                        Your new password must be different from previous used passwords.
                    </p>
                </div>
                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="rounded-md shadow-sm space-y-4">
                        <div>
                            <label htmlFor="new-password" title="New Password" className="block text-sm font-medium text-gray-700 mb-1">
                                New Password
                            </label>
                            <input
                                id="new-password"
                                name="new_password"
                                type={showPassword ? "text" : "password"}
                                required
                                className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                                placeholder="••••••••"
                            />
                        </div>
                        <div>
                            <label htmlFor="confirm-password" title="Confirm Password" className="block text-sm font-medium text-gray-700 mb-1">
                                Confirm New Password
                            </label>
                            <input
                                id="confirm-password"
                                name="confirm_password"
                                type={showPassword ? "text" : "password"}
                                required
                                className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <input
                                id="show-password"
                                type="checkbox"
                                className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded cursor-pointer"
                                onChange={() => setShowPassword(!showPassword)}
                            />
                            <label htmlFor="show-password" className="ml-2 block text-sm text-gray-900 cursor-pointer">
                                Show passwords
                            </label>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150 ease-in-out"
                    >
                        Reset Password
                    </button>

                </form>
                <div className="text-center mt-4">
                    <Link to="/login" className="font-medium text-indigo-600 hover:text-indigo-500 text-sm">
                        Back to login
                    </Link>
                </div>
            </div>
        </div>
    );
}
