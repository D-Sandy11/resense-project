import React from "react";
import { useLocation } from "react-router-dom";

import { AntdFlex, AntdResult, AntdTypography } from "@/core/AntdWrappers";

import translator from "@/i18n/translator";

const { Text } = AntdTypography;

const InvalidInvitation: React.FC = () => {
  const location = useLocation();
  const data = location.state;
  console.log(location);
  const subtitleComponent = () => {
    return (
      <AntdFlex vertical>
        <AntdFlex justify="center" align="center" gap={5}>
          <Text>{translator("login.invalidInvitationSubtext")} :</Text>
          <Text type="danger">{data?.errorMsg}</Text>
        </AntdFlex>
        <Text type="secondary">{translator("login.invalidInvitationHelpText")}</Text>
      </AntdFlex>
    );
  };

  return <AntdResult status="warning" title={translator("login.invalidInvitation")} subTitle={subtitleComponent()} />;
};

export default InvalidInvitation;
