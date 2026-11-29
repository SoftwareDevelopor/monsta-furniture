
import React, { createContext, useEffect, useState } from 'react'

export let usercontext = createContext()
export default function MainContext({ children }) {

  let [token, settoken] = useState(localStorage.getItem("Token") ? localStorage.getItem("Token") : "")
  let [company, setcompany] = useState(localStorage.getItem("Company") ? JSON.parse(localStorage.getItem("Company")) : null)

  useEffect(() => {
    localStorage.setItem("Token", token)
    localStorage.setItem("Company", JSON.stringify(company))
  }, [token, company])

  let obj = {
    token,
    settoken,
    company, setcompany
  }

  return (
    <usercontext.Provider value={obj}>
      {children}
    </usercontext.Provider>
  )
}
