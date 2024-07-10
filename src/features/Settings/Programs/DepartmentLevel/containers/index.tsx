import React, { useState } from "react";

import CustomTabs from "@/shared/CustomTab";

import { AntdButton, AntdFlex } from "@/core/AntdWrappers";
import Title from "antd/es/typography/Title";
import { SETTINGS_ROUTES } from "@/utils/constants/routeConstants";
import ProgramsListContainer from "./ProgramsListContainer";
import translator from "@/i18n/translator";
import ProgramInfoContainer from "./ProgramInfoContainer";
import NewCustomModal from "@/shared/NewCustomModal";
import { Form } from "antd";

const { ACTIVE_PROGRAMS, DRAFT_PROGRAMS, CLOSED_PROGRAMS } = SETTINGS_ROUTES;

const DepartmentLevel: React.FC = () => {
  const items = [
    {
      key: ACTIVE_PROGRAMS,
      label: "Active Programs",
      children: <ProgramsListContainer type={ACTIVE_PROGRAMS} />,
    },
    {
      key: DRAFT_PROGRAMS,
      label: "Draft Programs",
      children: <ProgramsListContainer type={DRAFT_PROGRAMS} />,
    },
    {
      key: CLOSED_PROGRAMS,
      label: "Closed Programs",
      children: <ProgramsListContainer type={CLOSED_PROGRAMS} />,
    },
  ];

  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  // Create a form instance
  const [form] = Form.useForm();

  return (
    <AntdFlex vertical gap={16} className="flex-1 ovf-y">
      <AntdFlex justify="space-between">
        <Title level={5} className="fw-bold">
          Department-level Programs
        </Title>

        <AntdButton type="primary" ghost onClick={toggleModal}>
          {translator("settings.program.button.createProgram")}
        </AntdButton>

        <NewCustomModal
          form={form}
          formName={"createProgram"}
          title={translator("settings.academicMasters.programStructure.createTitle")}
          isOpen={isModalOpen}
          footer={null}
          width={1000}
          closable={false}
          primaryButtonText={translator("settings.academicMasters.createButton")}
          cancelText={translator("settings.academicMasters.cancel")}
          handleOnCancel={toggleModal}
          className="full-screen-modal"
        >
          {/* TODO: Need to fix implementation of form */}
          <ProgramInfoContainer />
        </NewCustomModal>
      </AntdFlex>

      <AntdFlex className="rs-page-content flex-1 ovf-y flex-column">
        <AntdFlex className="rs-card flex-column bg-light p-rel mh100 ovf-y">
          <CustomTabs items={items} />
        </AntdFlex>
      </AntdFlex>
    </AntdFlex>
  );
};

export default DepartmentLevel;
