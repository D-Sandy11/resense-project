import { FormikProps, FormikValues } from "formik";
import React from "react";

const ErpCoordinatorModalComponent: React.FC<{ formik: FormikProps<FormikValues>; selectedAction: string }> = ({
  formik,
  selectedAction,
}) => {
  console.log(formik, selectedAction);

  return <div>ErpCoordinatorModalComponent</div>;
};

export default ErpCoordinatorModalComponent;
