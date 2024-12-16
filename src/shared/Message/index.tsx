// Notification.tsx
import React, { useEffect } from "react";
import { notification } from "antd";
import { resetMessage } from "./slice";
import { RootState } from "@/redux/store";
import { useAppDispatch, useAppSelector } from "@/redux/reduxHooks";

const Notification: React.FC = () => {
  const dispatch = useAppDispatch();
  const { type = "", message = "" } = useAppSelector((state: RootState) => state.message);

  const [api, contextHolder] = notification.useNotification();

  useEffect(() => {
    if (type && message) {
      api.open({
        type: type as "success" | "error" | "info" | "warning",
        message,
        duration: 8,
        showProgress: true,
        pauseOnHover: true,
        placement: "top",
        onClose: () => {
          dispatch(resetMessage());
        },
      });
    }
    return () => {
      dispatch(resetMessage());
    };
  }, [type, message, api, dispatch]);

  return <>{contextHolder}</>;
};

export default Notification;
