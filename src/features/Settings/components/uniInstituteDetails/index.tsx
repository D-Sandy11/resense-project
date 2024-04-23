import React from "react";
import { AntdFlex, Typography, AntdDivider, AntdButton, AntdImage } from "@/core/AntdWrappers";
import { EditOutlined } from "@/core/AntdIconsWrapper";

import TabPanel from "@/features/Settings/components/uniInstituteDetails/TabPanel";

import translator from "@/i18n/translator";

import orgIcon from "@/assets/images/logo.png";
import { Layout } from "antd";

const { Text, Title } = Typography;

const BasicDetails: React.FC = () => {
  const value = "horizontal";

  return (
    <Layout.Content>
      <AntdFlex justify="space-between">
        <AntdFlex vertical={value === "horizontal"} align="left">
          <TabPanel />
        </AntdFlex>

        <AntdFlex vertical={value === "horizontal"} align="right">
          <AntdButton type="default" icon={<EditOutlined />}>
            {translator("settings.uniInstDetails.edit")}
          </AntdButton>
        </AntdFlex>
      </AntdFlex>

      <AntdFlex vertical>
        <AntdDivider />

        <AntdFlex vertical gap="large">
          <AntdFlex>
            <Title level={5}>{translator("settings.uniInstDetails.address")}</Title>
          </AntdFlex>

          <AntdFlex justify="space-between" wrap="wrap">
            {/* Address column */}
            <AntdFlex vertical>
              <Text type="secondary">{translator("settings.uniInstDetails.address")}</Text>
              <div>
                <Text>Address Line 1</Text>
              </div>
              <div>
                <Text>Address Line 2</Text>
              </div>
            </AntdFlex>

            {/* City column */}
            <AntdFlex vertical>
              <Text type="secondary">{translator("settings.uniInstDetails.city")}</Text>
              <div>
                <Text>GopalPur</Text>
              </div>
            </AntdFlex>

            {/* Pin  column */}
            <AntdFlex vertical>
              <Text type="secondary">{translator("settings.uniInstDetails.pincode")}</Text>
              <div>
                <Text>411033</Text>
              </div>
            </AntdFlex>

            {/* City column */}

            <AntdFlex vertical>
              <Text type="secondary">{translator("settings.uniInstDetails.country")}</Text>
              <div>
                <Text>India</Text>
              </div>
            </AntdFlex>
            <AntdFlex vertical>
              <Text type="secondary">{translator("settings.uniInstDetails.state")}</Text>
              <div>
                <Text>Maharashtra</Text>
              </div>
            </AntdFlex>
          </AntdFlex>
        </AntdFlex>

        <AntdDivider />

        <AntdFlex vertical>
          <AntdFlex>
            <Title level={5}>{translator("settings.uniInstDetails.contact")}</Title>
          </AntdFlex>

          <AntdFlex gap="large">
            <AntdFlex vertical>
              <Text type="secondary">{translator("settings.uniInstDetails.emailId")}</Text>
              <div>
                <Text>coe@sveri.ac.in</Text>
              </div>
            </AntdFlex>

            <AntdFlex vertical>
              <Text type="secondary">{translator("settings.uniInstDetails.contactNumber")}</Text>
              <div>
                <Text>9545553888</Text>
              </div>
            </AntdFlex>
          </AntdFlex>
        </AntdFlex>

        <AntdDivider />

        <AntdFlex vertical>
          <AntdFlex>
            <Title level={5}>{translator("settings.uniInstDetails.establishment")}</Title>
          </AntdFlex>
          <AntdFlex vertical>
            <Text type="secondary">{translator("settings.uniInstDetails.establishmentAndComm")}</Text>
            <div>
              <Text>2019-2020</Text>
            </div>
          </AntdFlex>
        </AntdFlex>

        <AntdDivider />

        <AntdFlex vertical>
          <AntdFlex>
            <Title level={5}>{translator("settings.uniInstDetails.orgLogo")}</Title>
          </AntdFlex>
          <AntdFlex>
            <AntdImage width={100} src={orgIcon} />
          </AntdFlex>
        </AntdFlex>
      </AntdFlex>
    </Layout.Content>
  );
};

export default BasicDetails;
