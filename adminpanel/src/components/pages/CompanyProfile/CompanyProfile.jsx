import React, { useContext, useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import '../../../App.css'
import axios from 'axios'
import { toast } from 'react-toastify'
import { usercontext } from '../../../MainContext'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import Leaflet from 'leaflet'
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markershadow from 'leaflet/dist/images/marker-shadow.png'

let defaultLocation = Leaflet.icon({
  iconUrl: markerIcon,
  shadowUrl: markershadow,
  iconAnchor: [12, 41]
})
Leaflet.Marker.prototype.options.icon = defaultLocation

function MapController({ center }) {
  const map = useMap()
  map.setView(center, 15)
  return null
}

export default function CompanyProfile() {

  let { name } = useParams()

  let route = useNavigate()

  let [image, setimage] = useState("")
  let [preview, setpreview] = useState("")
  let { setcompany } = useContext(usercontext)
  let [companydetails, setcompanydetails] = useState({})
  let [imagePath, setimagePath] = useState("")
  let [position, setposition] = useState([20, 80])
  let [marker, setMarkers] = useState([])

  let company_size = [
    {
      id: 0,
      list: "0-100",
    },
    {
      id: 1,
      list: "100-200",
    },
    {
      id: 2,
      list: "200-300",
    },
    {
      id: 3,
      list: "300-400",
    },
    {
      id: 4,
      list: "400-500",
    },
    {
      id: 5,
      list: "500-600",
    }
  ]

  const ByteSize = 1024

  let changelogo = (e) => {
    let logosize = e.target.files[0].size
    if ((50 * ByteSize) < logosize < (120 * 1024)) {
      setimage(e.target.files[0])
    }
    setpreview(URL.createObjectURL(e.target.files[0]))
  }

  useEffect(() => {
    axios.post("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/company-profile/view-company-profile", {
      name: name
    }).then((response) => {
      if (response.data.status == true) {
        toast.success(response.data.msg)
        setcompanydetails(response.data._data)
        setimagePath(response.data.imagepath)
        console.log(response.data._data)
      }
      else {
        toast.info(response.data.msg)
      }
    }).catch(() => {
      toast.error("Something went wrong...!")
    })
  }, [name])

  var apiurl
  
  if (name) {
    apiurl = `https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/company-profile/update-company-profile/${name}`
  }
  else {
    apiurl = "https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/company-profile/create-company-profile"
  }

  let createcompany = (e) => {
    e.preventDefault()
    let website = e.target.company_website.value.trim()
    if (image || website.startsWith('https://')) {
      axios.post(apiurl, e.target)
        .then((response) => {
          if (response.data.status == true) {
            toast.success(response.data.msg)
            setcompany(response.data._data)
            e.target.reset()
            route('/view-company-profile')
          }
          else {
            toast.info(response.data.msg)
          }
        }).catch(() => {
          toast.error("Something went wrong...!")
        })
    }
    else {
      alert("Company Logo Size should be from 50KB to 120KB. Please reduce the company logo size.")
      toast.info("Please be sure your website starts with https://")
    }
  }

  let handlesearch = (e) => {
    axios.get("https://nominatim.openstreetmap.org/search", {
      params: {
        format: 'json',
        q: `${e.target.value}`,
        limit: 1
      },
      headers: {
        // Nominatim requires a custom User-Agent identifying your app
        'User-Agent': 'Monsta_Furniture_App/1.0'
      }
    }).then((res) => {
      const { lat, lon, display_name } = res.data[0];
      const newCoords = [parseFloat(lat), parseFloat(lon)];
      setposition(newCoords);
      setMarkers([{ lat: newCoords[0], lng: newCoords[1], name: display_name }]);
    }).catch(() => {
      toast.error("Something went wrong...!")
    })
  }

  return (
    <div className='gradient'>

      <h3 className="text-lg p-2 border-b border-gray-400 py-3 mb-3">
        Home/
        <Link to="/company-profile" className="text-blue-900 hover:text-blue-700">
          Company Profile
        </Link>
      </h3>

      <form action="" className='p-5 bg-white rounded-lg m-5' onSubmit={createcompany}>
        <div className='grid grid-cols-[40%_auto] gap-3 '>

          <div className="">
            <h1 className='text-xl font-semibold'>Company Logo</h1>

            <div className=" flex flex-col items-center gap-2">
              <label for="dropzone-file" class="flex flex-col items-center justify-center w-full h-[250px] border-2 border-gray-500 border-dashed rounded-lg cursor-pointer bg-gray-100 mt-2 dark:border-gray-600 dark:hover:border-gray-500">
                <div class="flex flex-col items-center justify-center pt-5 pb-6">
                  <svg class="w-8 h-8 mb-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
                    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2" />
                  </svg>
                  <p class="mb-2 text-sm text-gray-500 dark:text-gray-400">Click to upload
                  </p>
                  <p className='text-2xl font-semibold'> Drag and Drop</p>
                </div>
                <input id="dropzone-file" type="file" onChange={changelogo} name='company_logo' class="hidden" />
              </label>

              {
                preview ?
                  <figure className='max-w-[200px] p-3  border border-gray-100'>
                    <img src={preview} alt={image.name} className='w-full rounded-xl' />
                  </figure>
                  :
                  name &&
                  <figure className='max-w-[200px] p-3  border border-gray-100'>
                    <img src={imagePath + companydetails?.company_logo} alt={companydetails?.company_logo} className='w-full rounded-xl' />
                  </figure>
              }
            </div>

          </div>


          <div className="">
            <div className="">
              <label htmlFor="name">Company Name</label>
              <input type="text" name="name" className='w-full py-3 text-gray-700 shadow-sm rounded-lg border ps-3 my-3 focus:outline-0' id="" placeholder='Company Name..' defaultValue={companydetails?.name} />
            </div>
            <div className="">
              <label htmlFor="email">Company Email Address</label>
              <input type="email" name="email" className='w-full py-3 text-gray-700 shadow-sm rounded-lg border ps-3 my-3 focus:outline-0' id="" placeholder='Company Email Address..' defaultValue={companydetails?.email} />
            </div>

            <div className="">
              <label htmlFor="mobile_number">Company Contact Number</label>
              <input type="tel" name="mobile_number" className='w-full py-3 text-gray-700 shadow-sm rounded-lg border ps-3 my-3 focus:outline-0' id="" placeholder='Company Contact Number..' defaultValue={companydetails?.mobile_number}/>
            </div>
          </div>

        </div>

        <div className="grid grid-cols-3 items-center gap-2">
          <div className="">
            <label htmlFor="Industry">Industry belongs to </label>
            <input type="text" name="company_industry" className='w-full py-3 text-gray-700 shadow-sm rounded-lg border ps-3 my-3 focus:outline-0' id="" placeholder='Company belongs to which Industry..' defaultValue={companydetails?.company_industry}/>
          </div>
          <div className="">
            <label htmlFor="Company Type">Company Type </label>
            <input type="text" name="company_type" className='w-full py-3 text-gray-700 shadow-sm rounded-lg border ps-3 my-3 focus:outline-0' id="" placeholder='Either Private Limited or Government..' defaultValue={companydetails?.company_type}/>
          </div>
          <div className="">
            <label htmlFor="Village">Company Size</label>
            <select name="company_size" className='w-full py-3 text-gray-700 shadow-sm rounded-lg border ps-3 my-3 focus:outline-0' id="">
              <option value="">Select Company Size</option>
              {
                company_size.length > 0 &&
                company_size.map((items, index) => {
                  return (
                    <option key={index} value={items.id} selected={companydetails?.company_size==items.id ? "selected" : ""}>{items.id} {'-->'} {items.list}</option>
                  )
                })
              }
            </select>
          </div>
        </div>
        <div className="grid grid-cols-3 items-center gap-2">
          <div className="">
            <label htmlFor="GST Number">GST Number</label>
            <input type="text" name="gstin_taxid" className='w-full py-3 text-gray-700 shadow-sm rounded-lg border ps-3 focus:outline-0' id="" placeholder='GST Number...' defaultValue={companydetails?.gstin}/>
          </div>
          <div className="">
            <label htmlFor="Tax Payeer">Tax Payeer ID</label>
            <input type="text" name="taxid" className='w-full py-3 text-gray-700 shadow-sm rounded-lg border ps-3 focus:outline-0' id="" placeholder='Tax Id..' defaultValue={companydetails?.taxid}/>
          </div>
          <div className="">
            <label htmlFor="Company Website">Company Website </label>
            <input type="url" name="company_website" className='w-full py-3 text-gray-700 shadow-sm rounded-lg border ps-3 my-3 focus:outline-0' id="" placeholder='Company Website..' defaultValue={companydetails?.company_website}/>
          </div>
        </div>

        <div className="">
          <h1 className='py-5 text-xl'>Company Address</h1>
          <div className="grid grid-cols-2 items-center gap-3">
            <div className="">
              <label htmlFor="Village">Village Name</label>
              <input type="text" name="village" className='w-full py-3 text-gray-700 shadow-sm rounded-lg border ps-3 my-3 focus:outline-0' id="" placeholder='Village Name..' defaultValue={companydetails?.village}/>
            </div>
            <div className="">
              <label htmlFor="Post Office">Post Office (or Police Station)</label>
              <input type="text" name="post_office" className='w-full py-3 text-gray-700 shadow-sm rounded-lg border ps-3 my-3 focus:outline-0' id="" placeholder='Post Office..' defaultValue={companydetails?.post_office} onChange={handlesearch} />
            </div>
          </div>
          <div className="grid grid-cols-2 items-center gap-3">
            <div className="">
              <label htmlFor="District">District Name</label>
              <input type="text" name="district" className='w-full py-3 text-gray-700 shadow-sm rounded-lg border ps-3 my-3 focus:outline-0' id="" placeholder='District Name..' defaultValue={companydetails?.district}/>
            </div>
            <div className="">
              <label htmlFor="PIN Code">PIN Code Number</label>
              <input type="number" name="PIN_Code" className='w-full py-3 text-gray-700 shadow-sm rounded-lg border ps-3 my-3 focus:outline-0' id="" placeholder='PIN Code Number..' defaultValue={companydetails?.PIN_Code} min={'110001'} />
            </div>
          </div>
          <div className="grid grid-cols-2 items-center gap-3">
            <div className="">
              <label htmlFor="State">State Name</label>
              <input type="text" name="state" className='w-full py-3 text-gray-700 shadow-sm rounded-lg border ps-3 my-3 focus:outline-0' id="" placeholder='State..' defaultValue={companydetails?.state}/>
            </div>
            <div className="">
              <label htmlFor="Country">Country Name</label>
              <input type="text" name="country" className='w-full py-3 text-gray-700 shadow-sm rounded-lg border ps-3 my-3 focus:outline-0' id="" placeholder='Country Name..' defaultValue={companydetails?.country} />
            </div>

          </div>
        </div>

        <div className="mb-5 border rounded-lg overflow-hidden w-full h-[300px]">
          <MapContainer center={position} zoom={13} className='w-full h-full'>
            <MapController center={position} />
            <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">Open Stream Map</a> contributors' url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png' />
            {
              marker.length > 0 &&
              marker.map((item, index) => {
                return (
                  <Marker key={index} position={[item.lat, item.lng]}>
                    <Popup >
                      <div key={index} className="max-w-[200px]">
                        <strong>Found Location:</strong>
                        {item.name}
                      </div>
                    </Popup>
                  </Marker>
                )
              })
            }
          </MapContainer>
        </div>

        <button type="submit" className='px-5 py-4 bg-blue-400 hover:bg-sky-600 text-white rounded-lg'>{name ? "Update" : "Create"} Company</button>
      </form>

    </div>
  )
}
