"use client";
import React from "react";
import "./assets/css/style.css";
import { Provider } from "react-redux";
import myStore from "./store/Store";

// Rename the default function component to avoid the naming conflict.
export default function MainContextProvider({ children }) {

  return (
    <Provider store={myStore}>
        {children}
    </Provider>
  );
}
