/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";

import CustomTabs from "@/shared/CustomTab";

import { AntdButton, AntdFlex } from "@/core/AntdWrappers";
import Title from "antd/es/typography/Title";
import translator from "@/i18n/translator";
import { steps, tabItems } from "../../utils";
import { useCreateProgramMutation, useFetchProgramListQuery, useUpdateProgramMutation } from "../../api";
import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";
import CustomStepperModal from "@/shared/CustomStepperModal";

const DepartmentLevel: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);

  const organisationType = attributes?.organisation_type;

  // Query to fetch program list
  const { data: programList } = useFetchProgramListQuery({});

  // Create program  mutation
  const [createProgram] = useCreateProgramMutation();

  // Update program  mutation
  const [updateProgram] = useUpdateProgramMutation();

  const handleOnSubmit = async (values: any, currentStep: any, isLastStep: any, nextStep: any) => {
    console.log("here", values);
    if (currentStep === 0) {
      const response: any = await createProgram({
        data: values,
        currentStep: currentStep,
      });

      const { data } = response;
      nextStep();

      if (data?.success && isLastStep) {
        nextStep();
      }
    } else {
      const response: any = await updateProgram({
        data: values,
        currentStep: currentStep,
        programId: "",
      });

      const { data } = response;

      if (data?.success && isLastStep) {
        nextStep();
      }
    }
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
