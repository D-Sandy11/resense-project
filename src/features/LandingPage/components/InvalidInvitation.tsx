import React from "react";
import { Result } from "antd";

import translator from "@/i18n/translator";

const InvalidInvitation: React.FC = () => {
  return (
    <Result
      status="warning"
      title={translator("login.invalidInvitation")}
      subTitle={translator("login.invalidInvitationSubtext")}
    />
  );
};

export default InvalidInvitation;
