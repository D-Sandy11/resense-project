import React, { useState } from "react";
import { IReligionActionPopoverContainer } from "@/features/Employees/EmployeesSettings/Masters/Religions/Religions";
import { AntdForm } from "@/core/AntdWrappers";
import {
  DELETE,
  DELETE_FORM,
  EDIT,
  UPDATE_FORM,
} from "@/features/Employees/EmployeesSettings/Masters/Religions/constants";
import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";
import translator from "@/i18n/translator";
import ReligionsModalBody from "@/features/Employees/EmployeesSettings/Masters/Religions/component/ReligionsModalBody";

const ReligionActionPopoverContainer: React.FC<IReligionActionPopoverContainer> = ({ item, actionList }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState("");

  const isDeleteAction = selectedAction === DELETE;
  const isEditAction = selectedAction === EDIT;

  const formName = isDeleteAction ? DELETE_FORM : UPDATE_FORM;

  const togglePopoverOpen = () => setIsOpen(!isOpen);
  const toggleModal = () => setIsModalOpen(!isModalOpen);
  // const { data, refetch: refetchReligion } = useFetchSingleReligionQuery({ uid: item.attributes.uid });

  // const [updateReligion] = useUpdateReligionMutation();
  // const [deleteReligion] = useDeleteReligionMutation();

  // const initialValues = data?.attributes;

  const [form] = AntdForm.useForm();

  // useEffect(() => {
  //   if (isModalOpen) {
  //     refetchReligion();
  //     // form.setFieldsValue(initialValues);
  //   }
  // }, [isModalOpen, refetchReligion]);

  console.log(item, actionList);

  const handleOnUpdate = () => {
    console.log("update");
  };

  const handleOnDelete = async () => {
    console.log("delete");
    // try {
    //   // const response = await deleteReligion(item.attributes.uid || "");

    //   if (response.data?.success) {
    //     toggleModal();
    //   }
    // } catch (error) {
    //   console.error("Error during tool deletion:", error);
    // }
  };

  // return <div>ReligionActionPopoverContainer</div>;
  return (
    isModalOpen && (
      <NewCustomActionPopoverComponent
        formName={formName}
        form={form}
        isOpen={isOpen}
        selectedAction={selectedAction}
        togglePopoverOpen={togglePopoverOpen}
        setSelectedAction={setSelectedAction}
        width={700}
        actionListArray={actionList}
        isModalOpen={isModalOpen}
        toggleModal={toggleModal}
        className={
          isDeleteAction
            ? "rs-org-modal rs-org-modal-sm scrollable-modal"
            : "rs-org-modal rs-org-modal-md scrollable-modal"
        }
      >
        <ReligionsModalBody
          isEditAction={isEditAction}
          isDeleteAction={isDeleteAction}
          form={form}
          formName={formName}
          title={translator("employeeMasters.religions.edit")}
          handleFormSubmit={isDeleteAction ? handleOnDelete : handleOnUpdate}
        />
      </NewCustomActionPopoverComponent>
    )
  );
};

export default ReligionActionPopoverContainer;
