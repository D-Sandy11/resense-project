import React from "react";

import { AntdResult } from "@/core/AntdWrappers";
import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";
import translator from "@/i18n/translator";

import { humanizeText } from "@/utils/textUtils";

const Dashboard: React.FC = () => {
  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);

  return (
    <AntdResult
      status="success"
      title={translator("dashboard.welcomeText") + " " + humanizeText(attributes?.organisation_name) || ""}
      subTitle={translator("dashboard.welcomeSubtext")}
    />
  );
};

export default Dashboard;
