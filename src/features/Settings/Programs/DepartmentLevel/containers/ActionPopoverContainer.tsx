/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";
import { Form } from "antd";

import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";

import ProgramInfoContainer from "./ProgramInfoContainer";
import { programActionList } from "../../utils";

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

  return (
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
      className={"full-screen-modal"}
    >
      <ProgramInfoContainer />
    </NewCustomActionPopoverComponent>
  );
};

export default ActionPopoverContainer;
