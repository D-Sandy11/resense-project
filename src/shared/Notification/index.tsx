import React, { useEffect } from "react";
import { App as AppProvider } from "antd";

import { RootState } from "@/redux/store";
import { resetNotification } from "./slice";
import { useAppDispatch, useAppSelector } from "@/redux/reduxHooks";

import translator from "@/i18n/translator";

import { ERROR, SUCCESS } from "@/utils/constants/appConstants";

const Notification: React.FC = () => {
  const { type, message: errorMsg } = useAppSelector((state: RootState) => state.notification);
  const dispatch = useAppDispatch();
  const { message } = AppProvider.useApp();

  const onClose = () => {
    message.destroy();
    dispatch(resetNotification());
  };

  useEffect(() => {
    if (type === ERROR) {
      message.open({ type: "error", content: errorMsg || translator("error.errorFallbackMessage"), onClose: onClose });
    } else if (type === SUCCESS) {
      message.open({ type: "success", content: errorMsg });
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
