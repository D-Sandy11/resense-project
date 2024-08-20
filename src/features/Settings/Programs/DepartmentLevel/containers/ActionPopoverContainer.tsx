/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";
import { Form } from "antd";

import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";

import { programActionList, steps } from "../../utils";
import CloseProgramComponent from "../../SharedComponents/CloseProgram/CloseProgramComponent";
import { DELETE, EDIT } from "@/features/Settings/constants";
import CustomStepperModal from "@/shared/CustomStepperModal";
import CustomConfirmDeleteModal from "@/shared/CustomConfirmDeleteModal";

interface IActionPopoverContainer {
  item: any;
}

const ActionPopoverContainer: React.FC<IActionPopoverContainer> = ({ item }) => {
  console.log(item);

  const [isOpen, setIsOpen] = useState(false);
  const togglePopoverOpen = () => setIsOpen(!isOpen);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  // Maintaining the selected action name
  const [selectedAction, setSelectedAction] = useState<string | null>(null);

  //Create a form instance
  const [form] = Form.useForm();

  //handle on create new program
  //   const handleOnSubmit = async (values: IProgramStructure) => {
  //     console.log(values);
  //   };

  //handle on delete program
  //   const handleOnDelete = async () => {};

  //   useEffect(() => {
  //     if (selectedAction !== null) {
  //       refetch();
  //     }
  //   }, [selectedAction]);

  const isEdit = selectedAction === EDIT;
  const isDelete = selectedAction === DELETE;

  const handleOnSubmit = (values: any, currentStep: any) => {
    console.log("hehe", values, currentStep);
  };

  return isEdit ? (
    <CustomStepperModal
      className="full-screen-modal"
      title={"Edit Department-Level Program"}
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
  ) : (
    <NewCustomActionPopoverComponent
      formName={"editProgram"}
      actionListArray={programActionList}
      form={form}
      isOpen={isOpen}
      togglePopoverOpen={togglePopoverOpen}
      isModalOpen={isModalOpen}
      toggleModal={toggleModal}
      selectedAction={selectedAction || ""}
      setSelectedAction={setSelectedAction}
      className={isDelete ? "rs-org-modal rs-org-modal-sm" : "rs-org-modal rs-org-modal-md"}
    >
      {isDelete ? <CustomConfirmDeleteModal value={item.name} /> : <CloseProgramComponent />}
    </NewCustomActionPopoverComponent>
  );
};

export default ActionPopoverContainer;
