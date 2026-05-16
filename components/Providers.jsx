"use client";

import { useRef, useEffect } from "react";
import { Provider } from "react-redux";
import { Toaster } from "react-hot-toast";
import { makeStore } from "@/store/store";
import { useGetMeQuery } from "@/store/api/authApi";
import { initTheme } from "@/store/slices/themeSlice";
import { useDispatch } from "react-redux";

function AuthInitializer({ children }) {
  useGetMeQuery(undefined, { refetchOnMountOrArgChange: true });
  return children;
}

function ThemeInitializer({ children }) {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(initTheme());
  }, [dispatch]);

  return children;
}

export default function Providers({ children }) {
  const storeRef = useRef(null);

  if (!storeRef.current) {
    storeRef.current = makeStore();
  }

  return (
    <Provider store={storeRef.current}>
      <ThemeInitializer>
        <AuthInitializer>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              className: "dark:bg-slate-800 dark:text-white",
            }}
          />
        </AuthInitializer>
      </ThemeInitializer>
    </Provider>
  );
}
