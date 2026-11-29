'use client';

import React, { useContext, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router';

import axios from 'axios';

import { usercontext } from '../../../MainContext';
import { toast } from 'react-toastify';
import { BuildingOffice2Icon, DocumentCheckIcon, EnvelopeIcon, GlobeAltIcon, MapPinIcon, PencilSquareIcon, PhoneIcon, PlusIcon, ShieldCheckIcon, UserGroupIcon } from '@heroicons/react/16/solid';

import { HiShieldExclamation } from 'react-icons/hi';
import { AiFillDelete } from 'react-icons/ai';
import { LuBuilding2 } from 'react-icons/lu';

export default function AdminProfile() {
    const [activeTab, setActiveTab] = useState('general');

    let { company, setcompany } = useContext(usercontext)

    let [changeStatus, setchangeStatus] = useState(false)

    let [deletechangeStatus, setdeletechangeStatus] = useState(false)

    let route=useNavigate()

    let [companydetails, setcompanydetails] = useState({})

    let [imagePath, setimagePath] = useState("")

    useEffect(() => {
        axios.post("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/company-profile/view-company-profile", {
            name: company?.name
        }).then((response) => {
            if (response.data.status == true) {
                toast.success(response.data.msg)
                setcompanydetails(response.data._data)
                setimagePath(response.data.imagepath)
            }
            else {
                toast.info(response.data.msg)
            }
        }).catch(() => {
            toast.error("Something went wrong...!")
        })
    }, [company, changeStatus])

    let changestatus = () => {
        setchangeStatus(!changeStatus)
        if (window.confirm("Are you sure want to deactivate this company ?")) {
            axios.post("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/company-profile/change-company-status", {
                name: companydetails?.name,
                status: changeStatus
            }).then((response) => {
                if (response.data.status == true) {
                    if (changeStatus == true) {
                        toast.info(response.data.deactivatemsg)
                    }
                    else {
                        toast.success(response.data.msg)
                    }
                }
                else {
                    toast.info(response.data.msg)
                }
            }).catch(() => {
                toast.error("Something went wrong...!")
            })
        }
    }

    let deleteCompany = () => {
        if (window.confirm("Are you sure want to delete your Company ?")) {
            axios.post("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/company-profile/delete-company", {
                name: companydetails?.name
            }).then((response) => {
                if (response.data.status == true) {
                    setdeletechangeStatus(true)
                    setcompany(null)
                    toast.success(response.data.msg)
                }
                else {
                    toast.info(response.data.msg)
                }
            }).catch(() => {
                toast.error("Something went wrong...!")
            })
        }
    }

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-4 sm:p-6 lg:p-8 transition-colors">
            <div className="max-w-5xl mx-auto space-y-6">

                {/* Header Section with Actions */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <div className="flex items-center gap-2">
                            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                                Company Profile
                            </h1>
                            {
                                companydetails ?
                                    companydetails?.status == true ?
                                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold text-white bg-red-500">
                                            <HiShieldExclamation className="w-4 h-4" />
                                            Deactive
                                        </span>
                                        :
                                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold text-white bg-green-700">
                                            <ShieldCheckIcon className="w-3.5 h-3.5" />
                                            Active
                                        </span>
                                    :
                                    <></>
                            }
                        </div>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                            Overview of the organization details configured by the company owner.
                        </p>
                    </div>
                    {
                        companydetails && deletechangeStatus == false ?
                            <div className="flex items-center gap-2">
                                <Link to={`/company-profile/update/${companydetails?.name}`}>
                                    <button className="inline-flex items-center gap-1 px-2 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl shadow-lg shadow-indigo-500/20 transition-all">
                                        <PencilSquareIcon className="w-4 h-4" />
                                        Edit Profile Setup
                                    </button>
                                </Link>
                                <button onClick={changestatus} className="inline-flex items-center gap-1 px-2 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl shadow-lg shadow-indigo-500/20 transition-all">
                                    Change Company Status
                                </button>
                            </div>
                            :
                            <></>
                    }
                </div>

                {
                    companydetails && deletechangeStatus == false ?
                        <>
                            {/* Hero Banner Card */}
                            < div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl p-6 sm:p-8 shadow-sm relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 dark:bg-indigo-500/10 rounded-full"></div>

                                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 relative z-10">
                                    <figure className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800 flex items-center justify-center overflow-hidden shadow-md shrink-0">
                                        <img src={imagePath + companydetails?.company_logo} alt="Company Logo" className="w-full h-full object-cover" />
                                    </figure>

                                    <div className="space-y-1.5 flex-1">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                                                {companydetails.name}
                                            </h2>
                                            <span className="text-xs px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-md font-mono">
                                                {/* {companyData.companyType} */}Private
                                            </span>
                                        </div>
                                        <p className="text-sm text-slate-600 dark:text-slate-300 italic">
                                            {/* "{companyData.tagline}" */}Crafting comfort, defining your space.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Navigation Tabs */}
                            <div className="flex border-b border-slate-200 dark:border-slate-800 gap-6">
                                <button
                                    onClick={() => setActiveTab('general')}
                                    className={`pb-3 text-sm font-medium transition-colors relative ${activeTab === 'general'
                                        ? 'text-indigo-600 border-b-2 border-indigo-600 dark:text-indigo-400'
                                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                                        }`}
                                >
                                    General & Contact
                                </button>
                                <button
                                    onClick={() => setActiveTab('legal')}
                                    className={`pb-3 text-sm font-medium transition-colors relative ${activeTab === 'legal'
                                        ? 'text-indigo-600 border-b-2 border-indigo-600 dark:text-indigo-400'
                                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                                        }`}
                                >
                                    Tax & Legal Documents
                                </button>
                            </div>

                            {/* Tab 1: General & Contact Information */}
                            {activeTab === 'general' && (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fadeIn">
                                    {/* Organization Metrics */}
                                    <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl p-6 shadow-sm space-y-4">
                                        <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                                            <BuildingOffice2Icon className="w-4 h-4 text-indigo-500" />
                                            Organization Details
                                        </h3>
                                        <div className="space-y-3 text-sm">
                                            <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-800/60">
                                                <span className="text-slate-500">Industry</span>
                                                <span className="font-medium text-slate-800 dark:text-slate-200">{companydetails.company_industry}</span>
                                            </div>
                                            <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-800/60">
                                                <span className="text-slate-500">Company Size</span>
                                                <span className="font-medium text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                                                    <UserGroupIcon className="w-4 h-4 text-slate-400" />
                                                    {companydetails.company_size==0 ? '0-100' : companydetails.company_size ==1 ? '100-200' : companydetails.company_size==2 ? '200-300' : companydetails.company_size==3 ? '300-400' : companydetails.company_size==4 ? '400-500' : '500-600'}
                                                </span>
                                            </div>
                                            <div className="flex justify-between py-1.5">
                                                <span className="text-slate-500">Established Year</span>
                                                <span className="font-medium text-slate-800 dark:text-slate-200">{new Date(companydetails.created_at).getFullYear()}</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Contact & Address */}
                                    <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl p-6 shadow-sm space-y-4">
                                        <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                                            <MapPinIcon className="w-4 h-4 text-indigo-500" />
                                            Official Contacts & Address
                                        </h3>
                                        <div className="space-y-3 text-sm">
                                            <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                                                <EnvelopeIcon className="w-4 h-4 text-slate-400 shrink-0" />
                                                <span>{companydetails.email}</span>
                                            </div>
                                            <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                                                <PhoneIcon className="w-4 h-4 text-slate-400 shrink-0" />
                                                <span>{companydetails.mobile_number}</span>
                                            </div>
                                            <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                                                <GlobeAltIcon className="w-4 h-4 text-slate-400 shrink-0" />
                                                <a href={companydetails.company_website} target="_blank" rel="noreferrer" className=" hover:underline">
                                                    Company Website
                                                </a>
                                            </div>
                                            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 leading-relaxed">
                                                <span className="font-semibold block text-slate-700 dark:text-slate-300 mb-0.5">Registered Office:</span>
                                                {companydetails.village}, {companydetails.post_office}, {companydetails.district}, {companydetails.state} - {companydetails.PIN_Code}, {companydetails.country}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Tab 2: Tax & Legal Information */}
                            {activeTab === 'legal' && (
                                <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl p-6 shadow-sm space-y-6 animate-fadeIn">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h3 className="text-base font-bold text-slate-900 dark:text-white">Tax Registrations & Identifiers</h3>
                                            <p className="text-xs text-slate-500">Official identification codes submitted by the owner for invoicing and compliance.</p>
                                        </div>
                                        <DocumentCheckIcon className="w-6 h-6 text-emerald-500" />
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                                        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-800 space-y-1">
                                            <span className="text-xs font-semibold text-slate-400 uppercase">GSTIN Number</span>
                                            <p className="text-sm font-mono font-bold text-slate-800 dark:text-slate-200">{companydetails.gstin_taxid}</p>
                                        </div>
                                        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-800 space-y-1">
                                            <span className="text-xs font-semibold text-slate-400 uppercase">Tax Id</span>
                                            <p className="text-sm font-mono font-bold text-slate-800 dark:text-slate-200">{""}</p>
                                        </div>
                                        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-800 space-y-1">
                                            <span className="text-xs font-semibold text-slate-400 uppercase">CIN (Corporate ID)</span>
                                            <p className="text-sm font-mono font-bold text-slate-800 dark:text-slate-200">{""}</p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <button onClick={deleteCompany} className="inline-flex items-center gap-1 px-2 py-2 text-sm font-medium text-white bg-red-700 hover:bg-red-600 rounded-xl shadow-sm mt-3 shadow-indigo-500/20 transition-all">
                                <AiFillDelete className="w-4 h-4" />
                                Delete Company
                            </button>
                        </>
                        :
                        <>
                            <div className="bg-slate-900/50 border border-dashed border-slate-800 rounded-2xl p-12 text-center max-w-xl mx-auto mt-[100px]">
                                <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center mx-auto mb-4 text-slate-400">
                                    <LuBuilding2 className="w-6 h-6" />
                                </div>
                                <h3 className="text-base font-medium text-white mb-1">No company profile found</h3>
                                <p className="text-sm text-slate-400 mb-6 max-w-sm mx-auto">
                                    Get started by setting up your organization details, tax IDs, and company preferences and all details.
                                </p>
                                <button
                                    onClick={() => route('/company-profile')}
                                    className="inline-flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium px-4 py-2 rounded-lg border border-slate-700 transition-all duration-200"
                                >
                                    <PlusIcon className="w-4 h-4 text-indigo-400" />
                                    Create Your Company
                                </button>
                            </div>
                        </>
                }
            </div>
        </div >
    );
}