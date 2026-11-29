import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes } from 'react-router'
import { Route } from 'react-router'
import './index.css'
import Layout from './components/common/Layout'
import Dashboard from './components/pages/Dashboard'
import User from './components/pages/user/User'
import ContactEnquiry from './components/pages/Enquiry/ContactEnquiry'
import Newsletter from './components/pages/Enquiry/Newsletter'
import AddColor from './components/pages/Color/AddColor'
import ViewColor from './components/pages/Color/ViewColor'
import AddMaterial from './components/pages/Material/AddMaterial'
import ViewMaterial from './components/pages/Material/ViewMaterial'
import AddParentCategories from './components/pages/ParentCat/AddParentCategories'
import ViewParentCategories from './components/pages/ParentCat/ViewParentCategories'
import AddSubCategory from './components/pages/Sub_Category/AddSubCategory'
import ViewSubCategory from './components/pages/Sub_Category/ViewSubCategory'
import AddProduct from './components/pages/Product/AddProduct'
import ViewProduct from './components/pages/Product/ViewProduct'
import View_Why_Chhose_Us from './components/pages/Whychooseus/View_Why_Chhose_Us'
import Why_Choose_Us from './components/pages/Whychooseus/Add_Why_Choose_Us'
import Order from './components/pages/Order/Order'
import ViewSlider from './components/pages/Slider/ViewSlider'
import AddSlider from './components/pages/Slider/AddSlider'
import AddTestimonial from './components/pages/Testimonial/AddTestimonial'
import ViewTestimonial from './components/pages/Testimonial/ViewTestimonial'
import AddFAQs from './components/pages/FAQs/AddFAQs'
import ViewFAQs from './components/pages/FAQs/ViewFAQs'
import AddSubSubCategory from './components/pages/Sub_Sub_Category/AddSubSubCategory'
import ViewSubSubCategory from './components/pages/Sub_Sub_Category/ViewSubSubCategory'
import Register from './components/pages/Register'
import Login from './components/pages/Login'
import MainContext from './MainContext'
import ResetPassword from './components/pages/ResetPassword/ResetPassword'
import AdminProfile from './components/pages/AdminProfile/AdminProfile'
import CompanyProfile from './components/pages/CompanyProfile/CompanyProfile'
import ViewCompanyProfile from './components/pages/ViewCompanyProfile/ViewCompanyProfile'

createRoot(document.getElementById('root')).render(
  <MainContext>
    <BrowserRouter>
      <Routes >
        <Route path='/register' element={<Register />} />
        <Route path='/login' element={<Login />} />
        <Route path='/reset-password' element={<ResetPassword />} />
        <Route element={<Layout />}>
          <Route index path="/" element={<Dashboard />} />

          <Route path='/admin-profile' element={<AdminProfile />} />
          <Route path='/company-profile' element={<CompanyProfile />} />
          <Route path='/view-company-profile' element={<ViewCompanyProfile />} />
          <Route path='/company-profile/update/:name' element={<CompanyProfile />} />
          <Route path="/user" element={<User />} />
          <Route path="/enquiry" element={<ContactEnquiry />} />
          <Route path="/newsletter" element={<Newsletter />} />
          <Route path="/color/add" element={<AddColor />} />
          <Route path="/color/update/:id" element={<AddColor />} />
          <Route path="/color/view" element={<ViewColor />} />
          <Route path="/material/add" element={<AddMaterial />} />
          <Route path="/material/update/:id" element={<AddMaterial />} />
          <Route path="/material/view" element={<ViewMaterial />} />
          <Route path="/category/add" element={<AddParentCategories />} />
          <Route path="/category/update/:id" element={<AddParentCategories />} />
          <Route path="/category/view" element={<ViewParentCategories />} />
          <Route path="/category/sub-category/add" element={<AddSubCategory />} />
          <Route path="/category/sub-category/update/:id" element={<AddSubCategory />} />
          <Route path="/category/sub-category/view" element={<ViewSubCategory />} />
          <Route path="/category/sub-category/sub-sub-category/add-items" element={<AddSubSubCategory />} />
          <Route path='/category/sub-category/sub-sub-category/update/:id' element={<AddSubSubCategory />} />
          <Route path='/category/sub-category/sub-sub-category/view-items' element={<ViewSubSubCategory />} />
          <Route path="Product">
            <Route path="/Product/add-product-items" element={<AddProduct />} />
            <Route path="/Product/update/:id" element={<AddProduct />} />
            <Route path="/Product/view-product-items" element={<ViewProduct />} />
          </Route>
          <Route path="/why-choose-us/add" element={<Why_Choose_Us />} />
          <Route path="/why-choose-us/update/:id" element={<Why_Choose_Us />} />
          <Route path="/why-choose-us/view" element={<View_Why_Chhose_Us />} />
          <Route path="/orders/orders" element={<Order />} />
          <Route path="Slider">
            <Route path="/Slider/add" element={<AddSlider />} />
            <Route path="/Slider/update/:id" element={<AddSlider />} />
            <Route path="/Slider/view" element={<ViewSlider />} />
          </Route>
          <Route path="Testimonial">
            <Route path="/Testimonial/add" element={<AddTestimonial />} />
            <Route path="/Testimonial/update/:id" element={<AddTestimonial />} />
            <Route path="/Testimonial/view" element={<ViewTestimonial />} />
          </Route>
          <Route path="faq">
            <Route path="/faq/add" element={<AddFAQs />} />
            <Route path="/faq/update/:id" element={<AddFAQs />} />
            <Route path="/faq/view" element={<ViewFAQs />} />
          </Route>

        </Route>
      </Routes>

    </BrowserRouter>

  </MainContext>

)
