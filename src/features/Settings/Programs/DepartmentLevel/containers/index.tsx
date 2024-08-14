/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";

import CustomTabs from "@/shared/CustomTab";

import { AntdButton, AntdFlex } from "@/core/AntdWrappers";
import Title from "antd/es/typography/Title";
import translator from "@/i18n/translator";
import ProgramInfoContainer from "./ProgramInfoContainer";
import { tabItems } from "../../utils";
import { useFetchProgramListQuery } from "../../api";
import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";
import CustomStepperModal from "@/shared/CustomStepperModal";
import ProgramStructureModal from "../../SharedComponents/ProgramStructureModal";
import QualificationModal from "../../SharedComponents/QualificationModal";
import BatchWiseInfoModal from "../../SharedComponents/BatchWiseInfoModal";

const DepartmentLevel: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);

  const organisationType = attributes?.organisation_type;

  // Query to fetch program list
  const { data: programList } = useFetchProgramListQuery({});

  const steps = (form: any, current: any) => [
    {
      key: "1",
      label: translator("settings.program.stepper.label.ProgramInfo"),
      content: <ProgramInfoContainer form={form} current={current} />,
    },
    {
      key: "2",
      label: translator("settings.program.stepper.label.ProgramStructure"),
      content: <ProgramStructureModal form={form} current={current} />,
    },
    {
      key: "3",
      label: translator("settings.program.stepper.label.QualificationTitle"),
      content: <QualificationModal form={form} current={current} />,
    },
    {
      key: "4",
      label: translator("settings.program.stepper.label.BatchWiseInfo"),
      content: <BatchWiseInfoModal form={form} current={current} />,
    },
  ];

  const handleOnSubmit = (values: any, currentStep: any) => {
    console.log("hehe", values, currentStep);
  };

  return (
    <AntdFlex vertical gap={16} className="flex-1 ovf-y">
      <AntdFlex justify="space-between">
        <Title level={5} className="fw-bold">
          Department-level Programs
        </Title>

        <AntdButton type="primary" ghost onClick={toggleModal}>
          {translator("settings.program.button.createProgram")}
        </AntdButton>

        <CustomStepperModal
          className="full-screen-modal"
          title={"Create Department-Level Program"}
          isOpen={isModalOpen}
          footer={null}
          width={1000}
          closable={false}
          primaryButtonText={"Continue"}
          cancelText={"Cancel"}
          handleOnCancel={toggleModal}
          handleOnSubmit={handleOnSubmit}
          steps={steps}
        />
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
