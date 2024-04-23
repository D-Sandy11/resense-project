import React, { useEffect } from "react";
import { App as AppProvider } from "antd";

import { RootState } from "@/redux/store";
import { resetNotification } from "./slice";
import { useAppDispatch, useAppSelector } from "@/redux/reduxHooks";

import translator from "@/i18n/translator";

import { ERROR, SUCCESS } from "@/utils/constants/appConstants";

const Notification: React.FC = () => {
  const { type, message } = useAppSelector((state: RootState) => state.notification);
  const dispatch = useAppDispatch();
  const { notification } = AppProvider.useApp();

  useEffect(() => {
    if (type === ERROR) {
      notification.error({ message: message || translator("error.errorFallbackMessage") });
    } else if (type === SUCCESS) {
      notification.success({ message });
    } else {
      return;
    }

    return () => {
      dispatch(resetNotification());
    };
  });

  return <></>;
};

export default Notification;
