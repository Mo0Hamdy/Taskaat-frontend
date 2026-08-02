"use client";
import { useState, useEffect } from "react";
import { Provider } from "react-redux";
import { makeStore } from "../lib/store";
import { setCredentials, finishLoading } from "../lib/features/FormSlice";

export default function StoreProvider({ children }) {
  const [store] = useState(() => makeStore());

  useEffect(() => {
    const token = localStorage.getItem("token");
    const user = localStorage.getItem("user");
    if (token && user) {
      store.dispatch(setCredentials({ user: JSON.parse(user), token }));
    } else {
      store.dispatch(finishLoading());
    }
  }, [store]);

  return <Provider store={store}>{children}</Provider>;
}