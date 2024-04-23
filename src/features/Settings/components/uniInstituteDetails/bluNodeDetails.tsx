import React from "react";
import { AntdDivider, AntdButton, Typography, AntdTable, AntdTooltip, AntdFlex } from "@/core/AntdWrappers";
import { EditOutlined, InfoCircleOutlined } from "@/core/AntdIconsWrappers";

import TabPanel from "@/features/Settings/components/uniInstituteDetails/TabPanel";
import { subFacultyData, subFacultyColumns } from "@/features/Settings/utils";

import translator from "@/i18n/translator";

const { Text, Title } = Typography;

const BluNodeDetails: React.FC = () => {
  return (
    <AntdFlex vertical>
      <AntdFlex justify="space-between">
        <TabPanel />
      </AntdFlex>

      <AntdFlex vertical>
        <AntdDivider />

        <AntdFlex vertical>
          <AntdFlex>
            <Title level={5}>{translator("settings.uniInstDetails.orgAndYear")}</Title>
          </AntdFlex>
          <AntdFlex justify="flex-start" gap="large">
            <div style={{ flex: 1 }}>
              <Text type="secondary">{translator("settings.uniInstDetails.orgId")}</Text>
              <div>
                <Text>ABD1234ODE</Text>
              </div>
            </div>

            <div style={{ flex: 1 }}>
              <Text type="secondary">{translator("settings.uniInstDetails.startingYear")}</Text>
              <div>
                <Text>2017-18</Text>
                <AntdButton type="text" icon={<EditOutlined />} />
              </div>
            </div>
          </AntdFlex>
        </AntdFlex>

        <AntdDivider />

        <AntdFlex vertical>
          <AntdFlex align="middle">
            <Title level={5}>{translator("settings.uniInstDetails.eduLevel")}</Title>
            <AntdTooltip title={translator("settings.uniInstDetails.toolTip")}>
              <InfoCircleOutlined />
            </AntdTooltip>
          </AntdFlex>

          <AntdFlex style={{ display: "flex" }}>
            <div style={{ flex: 1 }}>
              <Text type="secondary">{translator("settings.uniInstDetails.eduLevelOffer1")}</Text>
              <div>
                <Text>UG</Text>
              </div>
            </div>
            <div style={{ flex: 1 }}>
              <Text type="secondary">{translator("settings.uniInstDetails.activeFrom")}</Text>
              <div>
                <Text>2017-18</Text>
                <AntdButton type="text" icon={<EditOutlined />} />
              </div>
            </div>
          </AntdFlex>
          <AntdFlex style={{ display: "flex" }}>
            <div style={{ flex: 1 }}>
              <Text type="secondary">{translator("settings.uniInstDetails.eduLevelOffer2")}</Text>
              <div>
                <Text>PG</Text>
              </div>
            </div>
            <div style={{ flex: 1 }}>
              <Text type="secondary">{translator("settings.uniInstDetails.activeFrom")}</Text>
              <div>
                <Text>2017-18</Text>
                <AntdButton type="text" icon={<EditOutlined />} />
              </div>
            </div>
          </AntdFlex>
        </AntdFlex>

        <AntdDivider />
        <AntdFlex vertical>
          <AntdFlex>
            <Title level={5}>{translator("settings.uniInstDetails.affiliationType")}</Title>
            <AntdTooltip title={translator("settings.uniInstDetails.toolTip")}>
              <InfoCircleOutlined />
            </AntdTooltip>
          </AntdFlex>

          <AntdFlex style={{ display: "flex" }}>
            <div style={{ flex: 1 }}>
              <Text type="secondary">{translator("settings.uniInstDetails.appAffiliationType1")}</Text>
              <div>
                <Text>Address Line 1</Text>
              </div>
            </div>
            <div style={{ flex: 1 }}>
              <Text type="secondary">{translator("settings.uniInstDetails.appAffiliationType2")}</Text>
              <div>
                <Text>GopalPur</Text>
              </div>
            </div>
            <div style={{ flex: 1 }}>
              <Text type="secondary">{translator("settings.uniInstDetails.appAffiliationType3")}</Text>
              <div>
                <Text>411033</Text>
              </div>
            </div>
          </AntdFlex>
        </AntdFlex>

        <AntdDivider />

        <AntdFlex vertical>
          <AntdFlex>
            <Title level={5}>{translator("settings.uniInstDetails.subFaculty")}</Title>
            <AntdTooltip title={translator("settings.uniInstDetails.toolTip")}>
              <InfoCircleOutlined />
            </AntdTooltip>
          </AntdFlex>
          <AntdFlex>
            <AntdTable dataSource={subFacultyData} columns={subFacultyColumns} pagination={false} />
          </AntdFlex>
        </AntdFlex>
      </AntdFlex>
    </AntdFlex>
  );
};

export default BluNodeDetails;
