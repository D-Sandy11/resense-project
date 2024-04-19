import React from "react";
import { AntdRow, AntdCol, Typography, AntdDivider, AntdButton, AntdImage } from "@/core/AntdWrappers";
import { EditOutlined } from "@/core/AntdIconsWrapper";

import TabPanel from "@/features/Settings/components/uniInstituteDetails/TabPanel";

import translator from "@/i18n/translator";

import orgIcon from "@/assets/images/logo.png";

const { Text, Title } = Typography;

const BasicDetails: React.FC = () => {
  return (
    <AntdRow justify="space-between" align={"middle"}>
      <AntdCol span={12}>
        <TabPanel />
      </AntdCol>

      <AntdCol>
        <AntdButton type="default" icon={<EditOutlined />}>
          {translator("settings.uniInstDetails.edit")}
        </AntdButton>
      </AntdCol>
      <AntdCol span={24}>
        <AntdDivider />

        <AntdCol>
          <AntdCol>
            <Title level={5}>{translator("settings.uniInstDetails.address")}</Title>
          </AntdCol>

          <AntdRow gutter={16}>
            {/* Address column */}
            <AntdCol span={8}>
              <Text type="secondary">{translator("settings.uniInstDetails.address")}</Text>
              <div>
                <Text>Address Line 1</Text>
              </div>
              <div>
                <Text>Address Line 2</Text>
              </div>
            </AntdCol>

            {/* City column */}
            <AntdCol span={8}>
              <Text type="secondary">{translator("settings.uniInstDetails.city")}</Text>
              <div>
                <Text>GopalPur</Text>
              </div>
            </AntdCol>

            {/* Pin  column */}
            <AntdCol span={8}>
              <Text type="secondary">{translator("settings.uniInstDetails.pincode")}</Text>
              <div>
                <Text>411033</Text>
              </div>
            </AntdCol>
          </AntdRow>

          <AntdRow gutter={16}>
            {/* City column */}
            <AntdCol span={8}>
              <Text type="secondary">{translator("settings.uniInstDetails.country")}</Text>
              <div>
                <Text>India</Text>
              </div>
            </AntdCol>
            <AntdCol span={8}>
              <Text type="secondary">{translator("settings.uniInstDetails.state")}</Text>
              <div>
                <Text>Maharashtra</Text>
              </div>
            </AntdCol>
          </AntdRow>
        </AntdCol>

        <AntdDivider />

        <AntdCol>
          <AntdCol>
            <Title level={5}>{translator("settings.uniInstDetails.contact")}</Title>
          </AntdCol>

          <AntdRow gutter={16}>
            <AntdCol span={8}>
              <Text type="secondary">{translator("settings.uniInstDetails.emailId")}</Text>
              <div>
                <Text>coe@sveri.ac.in</Text>
              </div>
            </AntdCol>

            <AntdCol span={8}>
              <Text type="secondary">{translator("settings.uniInstDetails.contactNumber")}</Text>
              <div>
                <Text>9545553888</Text>
              </div>
            </AntdCol>
          </AntdRow>
        </AntdCol>

        <AntdDivider />

        <AntdCol>
          <AntdCol>
            <Title level={5}>{translator("settings.uniInstDetails.establishment")}</Title>
          </AntdCol>
          <AntdRow gutter={16}>
            <AntdCol span={8}>
              <Text type="secondary">{translator("settings.uniInstDetails.establishmentAndComm")}</Text>
              <div>
                <Text>2019-2020</Text>
              </div>
            </AntdCol>
          </AntdRow>
        </AntdCol>

        <AntdDivider />

        <AntdCol>
          <AntdCol>
            <Title level={5}>{translator("settings.uniInstDetails.orgLogo")}</Title>
          </AntdCol>
          <AntdCol>
            <AntdImage
              width={100} // Set the width of the image
              src={orgIcon} // Update the path to your logo file
            />
          </AntdCol>
        </AntdCol>
      </AntdCol>
    </AntdRow>
  );
};

export default BasicDetails;
