import React, { useState } from "react";

import CustomTabs from "@/shared/CustomTab";

import { AntdButton, AntdFlex } from "@/core/AntdWrappers";
import Title from "antd/es/typography/Title";
import translator from "@/i18n/translator";
import ProgramInfoContainer from "./ProgramInfoContainer";
import NewCustomModal from "@/shared/NewCustomModal";
import { Form } from "antd";
import { tabItems } from "../../utils";
import { useFetchProgramListQuery } from "../../api";
import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";

const DepartmentLevel: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);

  const organisationType = attributes?.organisation_type;

  // Create a form instance
  const [form] = Form.useForm();

  // Query to fetch program list
  const { data: programList } = useFetchProgramListQuery({});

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
          <CustomTabs items={tabItems(programList?.data, organisationType)} />
        </AntdFlex>
      </AntdFlex>
    </AntdFlex>
  );
};

export default DepartmentLevel;
