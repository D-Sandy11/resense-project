import React from "react";

import { AntdResult } from "@/core/AntdWrappers";

import translator from "@/i18n/translator";

const InvalidInvitation: React.FC = () => {
  return (
    <AntdResult
      status="warning"
      title={translator("login.invalidInvitation")}
      subTitle={translator("login.invalidInvitationSubtext")}
    />
  );
};

export default InvalidInvitation;
