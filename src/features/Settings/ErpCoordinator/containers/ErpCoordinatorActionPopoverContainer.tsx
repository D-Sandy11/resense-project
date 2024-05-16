import React, { useState } from "react";
import { useFormik } from "formik";

import ErpCoordinatorModalComponent from "../components/ErpCoordinatorModalComponent";

import CustomActionPopoverComponent, { IAction } from "@/shared/CustomActionPopover";
import { IErpCoordinatorColumn } from "../utils";

interface IErpCoordinatorActionPopoverContainer {
  rowData: IErpCoordinatorColumn;
  actionListArray: IAction[];
}

const ErpCoordinatorActionPopoverContainer: React.FC<IErpCoordinatorActionPopoverContainer> = ({
  rowData,
  actionListArray,
}) => {
  const initialValues = {};
  const validationSchema = {};

  console.log("table row", rowData);

  const handleSubmit = () => {
    console.log("");
  };

  // this use state will contain your selected action key say "edit"
  const [selectedAction, setSelectedAction] = useState("");

  const formik = useFormik({
    initialValues: initialValues,
    validationSchema: validationSchema,
    onSubmit: handleSubmit,
  });

  const handleOnModalCancelClick = () => {};

  return (
    <CustomActionPopoverComponent
      formik={formik}
      actionListArray={actionListArray}
      selectedAction={selectedAction}
      setSelectedAction={setSelectedAction}
      ModalComponent={ErpCoordinatorModalComponent}
      isPrimaryButtonDisabled={false}
      handleOnModalCancelClick={handleOnModalCancelClick}
    />
  );
};

export default ErpCoordinatorActionPopoverContainer;
