import React, { useState } from "react";

import { AntdForm } from "@/core/AntdWrappers";

import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";

import { IProgramStructure } from "@/features/Settings/AcademicMasters/ProgramStructures/programStructure";

import EmployeeLoginModalBody from "../components/EmployeeLoginModalBody";
import { employeeLofinsActionList } from "../utils";
// import { useUpdateProgramStructureMutation } from "@/features/Settings/AcademicMasters/ProgramStructures/api";

interface IActionPopoverContainer {
  item: IProgramStructure;
}

const ActionPopoverContainer: React.FC<IActionPopoverContainer> = ({ item }) => {
  console.log(item);

  const [isOpen, setIsOpen] = useState(false);
  const togglePopoverOpen = () => setIsOpen(!isOpen);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  //initial values for update form
  //   const [initialValues, setInitialValues] = useState<IProgramStructure | object>({});

  // Maintaining the selected action name
  const [selectedAction, setSelectedAction] = useState<string | null>(null);

  // Update program structure mutation
  //   const [updateProgramStructureMutation] = useUpdateProgramStructureMutation();

  //Query to fetch selected program structure data
  //   const { data, refetch } = useFetchProgramStructureQuery(
  //     selectedAction
  //       ? {
  //           uid: item.uid,
  //         }
  //       : skipToken,
  //   );

  //   const programStructureData = data?.data?.attributes;
  //   const isDeleteSelected = selectedAction === DELETE;

  //Create a form instance
  const [form] = AntdForm.useForm();

  const formName = "employeeLoginsEditForm";

  //handle on create new program structure
  const handleOnSubmit = () => {
    // const response = await updateProgramStructureMutation({
    //   uid: programStructureData?.uid,
    //   params: programstructureData,
    // });
    // const { data } = response;
    // if (data?.success) {
    //   toggleModal();
    //   form.resetFields();
    // }
  };

  //set dynamic initial values of the form, because form does not re-render even if initial values changed
  //   useEffect(() => {
  //     const newInitialValues = updatedInitialValues(programStructureData);
  //     setInitialValues(newInitialValues);
  //     form.setFieldsValue(newInitialValues);
  //   }, [ form]);

  //To fetch the data when action is selected
  //   useEffect(() => {
  //     if (selectedAction !== null) {
  //       refetch();
  //     }
  //   }, [selectedAction]);

  return (
    <NewCustomActionPopoverComponent
      formName={formName}
      actionListArray={employeeLofinsActionList}
      form={form}
      isOpen={isOpen}
      togglePopoverOpen={togglePopoverOpen}
      isModalOpen={isModalOpen}
      toggleModal={toggleModal}
      selectedAction={selectedAction || ""}
      setSelectedAction={setSelectedAction}
      className={"rs-org-modal rs-org-modal-sm"}
    >
      <EmployeeLoginModalBody formName={formName} form={form} initialValues={{}} handleOnSubmit={handleOnSubmit} />
    </NewCustomActionPopoverComponent>
  );
};

export default ActionPopoverContainer;
