import React, { useState } from "react";
import { ISalutationActionPopoverContainer } from "../Salutations";
import { AntdForm } from "@/core/AntdWrappers";
import { DELETE, DELETE_FORM, EDIT, UPDATE_FORM } from "../constants";
import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";
import SalutationsModalBody from "../component/SalutationsModalBody";
import translator from "@/i18n/translator";

const SalutationActionPopoverContainer: React.FC<ISalutationActionPopoverContainer> = ({ item, actionList }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState("");

  const isDeleteAction = selectedAction === DELETE;
  const isEditAction = selectedAction === EDIT;

  const formName = isDeleteAction ? DELETE_FORM : UPDATE_FORM;

  const togglePopoverOpen = () => setIsOpen(!isOpen);
  const toggleModal = () => setIsModalOpen(!isModalOpen);
  // const { data, refetch: refetchSalutation } = useFetchSingleSalutationQuery({ uid: item.attributes.uid });

  // const [updateSalutation] = useUpdateSalutationMutation();
  // const [deleteSalutation] = useDeleteSalutationMutation();

  // const initialValues = data?.attributes;

  const [form] = AntdForm.useForm();

  // useEffect(() => {
  //   if (isModalOpen) {
  //     refetchSalutation();
  //     // form.setFieldsValue(initialValues);
  //   }
  // }, [isModalOpen, refetchSalutation]);

  console.log(item, actionList);

  const handleOnUpdate = () => {
    console.log("update");
  };

  const handleOnDelete = async () => {
    console.log("delete");
    // try {
    //   // const response = await deleteSalutation(item.attributes.uid || "");

    //   if (response.data?.success) {
    //     toggleModal();
    //   }
    // } catch (error) {
    //   console.error("Error during tool deletion:", error);
    // }
  };

  // return <div>SalutationActionPopoverContainer</div>;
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
        <SalutationsModalBody
          isEditAction={isEditAction}
          isDeleteAction={isDeleteAction}
          form={form}
          formName={formName}
          title={translator("employeeMasters.salutations.create")}
          handleFormSubmit={isDeleteAction ? handleOnDelete : handleOnUpdate}
        />
      </NewCustomActionPopoverComponent>
    )
  );
};

export default SalutationActionPopoverContainer;
