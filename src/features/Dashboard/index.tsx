import React from "react";

import { AntdResult } from "@/core/AntdWrappers";
import session from "@/utils/helpers/session";
import translator from "@/i18n/translator";

import { LOGGED_IN_USER } from "@/utils/constants/appConstants";
import { humanizeText } from "@/utils/textUtils";

const Dashboard: React.FC = () => {
  const loggedInUser = session.getItem(LOGGED_IN_USER);

  return (
    <AntdResult
      status="success"
      title={translator("dashboard.welcomeText") + " " + humanizeText(loggedInUser?.data?.attributes?.name)}
      subTitle={translator("dashboard.welcomeSubtext")}
    />
  );
};

export default Dashboard;
