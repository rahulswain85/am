"use client";

import { useEffect, useRef } from "react";
import { io } from "socket.io-client";
import { useDispatch, useSelector } from "react-redux";
import { SOCKET_URL } from "@/lib/constants";
import { ROLES } from "@/lib/constants";
import { addNotification } from "@/store/slices/notificationSlice";
import toast from "react-hot-toast";

export function useAdminSocket() {
  const dispatch = useDispatch();
  const socketRef = useRef(null);
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!isAuthenticated || user?.role !== ROLES.ADMIN) return;

    const socket = io(SOCKET_URL, {
      withCredentials: true,
      transports: ["websocket", "polling"],
    });

    socketRef.current = socket;

    socket.on("connect", () => {
      socket.emit("join_admin");
    });

    socket.on("new_appointment", (data) => {
      dispatch(addNotification(data));
      toast.success(data.message, { duration: 5000 });
    });

    return () => {
      socket.disconnect();
    };
  }, [isAuthenticated, user?.role, dispatch]);

  return socketRef;
}
