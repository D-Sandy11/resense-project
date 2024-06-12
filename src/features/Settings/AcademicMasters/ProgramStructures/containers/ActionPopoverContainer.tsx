import React, { useEffect, useState } from "react";
import { useFormik } from "formik";

import CustomActionPopoverComponent from "@/shared/CustomActionPopover";

import { programStructureActionList } from "../utils";
import ProgramStructureModalBody from "../components/ProgramStructureModalBody";
import { IProgramStructure } from "../programStructure";
import CustomConfirmDeleteModal from "@/shared/CustomConfirmDeleteModal";
import { DELETE } from "@/utils/constants/apiConstants";

interface IActionPopoverContainer {
  item: IProgramStructure;
}

const ActionPopoverContainer: React.FC<IActionPopoverContainer> = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);
  const togglePopoverOpen = () => setIsOpen(!isOpen);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  // Maintaining the selected action name
  const [selectedAction, setSelectedAction] = useState<string | null>(null);

  // Update program structure mutation
  // const [updateAdminMutation] = useUpdateAdminMutation();

  //Query to fetch selected program structure data
  // const { data: adminData, refetch } = useFetchAdminQuery(
  //   selectedAction
  //     ? {
  //         uid: item.uid,
  //       }
  //     : skipToken,
  // );

  const isDeleteSelected = selectedAction === DELETE;

  // Formik hook
  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {},
    validationSchema: {},
    onSubmit: (values) => handleOnUpdate(values),
  });

  // Handle on submit
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleOnUpdate = async (values: any) => {
    console.log(values);
    //  handle on update
  };

  useEffect(() => {
    if (selectedAction !== null) {
      // refetch();
    }
  }, [selectedAction]);

  return (
    <CustomActionPopoverComponent
      actionListArray={programStructureActionList}
      formik={formik}
      isOpen={isOpen}
      togglePopoverOpen={togglePopoverOpen}
      isModalOpen={isModalOpen}
      toggleModal={toggleModal}
      selectedAction={selectedAction || ""}
      setSelectedAction={setSelectedAction}
      width={isDeleteSelected ? 700 : 1000}
      isPrimaryButtonDisabled={!isDeleteSelected && !(formik.isValid && formik.dirty)}
      className={!isDeleteSelected ? "full-screen-modal" : ""}
    >
      {isDeleteSelected ? (
        <CustomConfirmDeleteModal value={item.faculty} />
      ) : (
        <ProgramStructureModalBody formik={formik} />
      )}
    </CustomActionPopoverComponent>
  );
};

export default ActionPopoverContainer;
