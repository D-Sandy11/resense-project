import React from "react";
import { AntdRow, AntdCol, AntdDivider, AntdButton, Typography, AntdTable, AntdTooltip } from "@/core/AntdWrappers";
import { EditOutlined, InfoCircleOutlined } from "@/core/AntdIconsWrapper";

import TabPanel from "@/features/Settings/components/uniInstituteDetails/TabPanel";

import translator from "@/i18n/translator";

const { Text, Title } = Typography;

const subFacultyData = [
  { srNo: "1", subFacultyOfStudy: "Engieering and Technology" },
  { srNo: "2", subFacultyOfStudy: "Engieering and Technology" },
  { srNo: "3", subFacultyOfStudy: "Engieering and Technology" },
];

const columns = [
  {
    title: "Sr no",
    dataIndex: "srNo",
    key: "srNo",
  },
  {
    title: "Sub-Faculty of Study",
    dataIndex: "subFacultyOfStudy",
    key: "subFacultyOfStudy",
  },
];

const BluNodeDetails: React.FC = () => {
  return (
    <AntdRow justify="space-between" align={"middle"}>
      <AntdCol span={12}>
        <TabPanel />
      </AntdCol>

      <AntdCol span={24}>
        <AntdDivider />

        <AntdCol>
          <AntdCol>
            <Title level={5}>{translator("settings.uniInstDetails.orgAndYear")}</Title>
          </AntdCol>
          <AntdRow gutter={16}>
            <AntdCol span={8}>
              <Text type="secondary">{translator("settings.uniInstDetails.orgId")}</Text>
              <div>
                <Text>ABD1234ODE</Text>
              </div>
            </AntdCol>

            <AntdCol span={8}>
              <Text type="secondary">{translator("settings.uniInstDetails.startingYear")}</Text>
              <div>
                <Text>2017-18</Text>
                <AntdButton type="text" icon={<EditOutlined />} />
              </div>
            </AntdCol>
          </AntdRow>
        </AntdCol>

        <AntdDivider />

        <AntdCol>
          <AntdRow align="middle">
            <Title level={5}>{translator("settings.uniInstDetails.eduLevel")}</Title>
            <AntdTooltip title={translator("settings.uniInstDetails.toolTip")}>
              <InfoCircleOutlined />
            </AntdTooltip>
          </AntdRow>
          <AntdRow gutter={16}>
            <AntdCol span={8}>
              <Text type="secondary">{translator("settings.uniInstDetails.eduLevelOffer1")}</Text>
              <div>
                <Text>UG</Text>
              </div>
            </AntdCol>
            <AntdCol span={8}>
              <Text type="secondary">{translator("settings.uniInstDetails.activeFrom")}</Text>
              <div>
                <Text>2017-18</Text>
                <AntdButton type="text" icon={<EditOutlined />} />
              </div>
            </AntdCol>
          </AntdRow>
          <AntdRow gutter={16}>
            <AntdCol span={8}>
              <Text type="secondary">{translator("settings.uniInstDetails.eduLevelOffer2")}</Text>
              <div>
                <Text>PG</Text>
              </div>
            </AntdCol>
            <AntdCol span={8}>
              <Text type="secondary">{translator("settings.uniInstDetails.activeFrom")}</Text>
              <div>
                <Text>2017-18</Text>
                <AntdButton type="text" icon={<EditOutlined />} />
              </div>
            </AntdCol>
          </AntdRow>
        </AntdCol>

        <AntdDivider />
        <AntdCol>
          <AntdRow>
            <Title level={5}>{translator("settings.uniInstDetails.affiliationType")}</Title>
            <AntdTooltip title={translator("settings.uniInstDetails.toolTip")}>
              <InfoCircleOutlined />
            </AntdTooltip>
          </AntdRow>

          <AntdRow gutter={24}>
            <AntdCol span={8}>
              <Text type="secondary">{translator("settings.uniInstDetails.appAffiliationType1")}</Text>
              <div>
                <Text>Address Line 1</Text>
              </div>
            </AntdCol>
            <AntdCol span={8}>
              <Text type="secondary">{translator("settings.uniInstDetails.appAffiliationType2")}</Text>
              <div>
                <Text>GopalPur</Text>
              </div>
            </AntdCol>
            <AntdCol span={8}>
              <Text type="secondary">{translator("settings.uniInstDetails.appAffiliationType3")}</Text>
              <div>
                <Text>411033</Text>
              </div>
            </AntdCol>
          </AntdRow>
        </AntdCol>

        <AntdDivider />

        <AntdCol>
          <AntdRow>
            <Title level={5}>{translator("settings.uniInstDetails.subFaculty")}</Title>
            <AntdTooltip title={translator("settings.uniInstDetails.toolTip")}>
              <InfoCircleOutlined />
            </AntdTooltip>
          </AntdRow>
          <AntdRow gutter={16}>
            <AntdTable dataSource={subFacultyData} columns={columns} pagination={false} />
          </AntdRow>
        </AntdCol>
      </AntdCol>
    </AntdRow>
  );
};

export default BluNodeDetails;
