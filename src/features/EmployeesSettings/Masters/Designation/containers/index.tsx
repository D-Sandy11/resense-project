import React, { useEffect, useState } from "react";
import { useFormik } from "formik";

import DesignationComponent from "@/features/EmployeesSettings/Masters/Designation/components/index";

import {
  useAddDesignationMutation,
  useListDesignationQuery,
  useUpdateDesignationOrderMutation,
} from "@/features/EmployeesSettings/Masters/Designation/api";

import {
  designationInitialValues,
  designationValidationSchemas,
} from "@/features/EmployeesSettings/Masters/Designation/utils";

import { IDataType, IDesignationData, IDesignationType } from "@/features/EmployeesSettings/Masters/employee_masters";

const DesignationContainer: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModalOpen = () => setIsModalOpen(!isModalOpen);

  const [data, setData] = useState<IDataType[]>();
  const [isReordering, setIsReordering] = useState(false);
  const toggleRedording = () => setIsReordering(!isReordering);

  const [addDesignationMutation] = useAddDesignationMutation();
  const [updateDesignationOrderMutation] = useUpdateDesignationOrderMutation();

  const { data: fetchDesignation, isLoading } = useListDesignationQuery(undefined, { refetchOnFocus: true });


  const handleOnSubmit = async (values: IDesignationType) => {
    const response = await addDesignationMutation({
      designation: {
        designation: values.designation,
      },
    });

    const { data } = response;

    if (data?.success) {
      toggleModalOpen();
      formik.resetForm();
    }
  };

  const handleFormSubmit = () => {
    formik.handleSubmit();
  };

  useEffect(() => {
    const transformedData: IDataType[] = fetchDesignation?.data.map((item: IDesignationData) => ({
      key: item?.attributes?.uid, // Assuming id or key is present in the dataSource
      designation: item?.attributes?.designation,
    }));
    setData(transformedData);
  }, [fetchDesignation?.data]);

  const handleRowReorder = (reorderedData: IDataType[]) => {
    setData(reorderedData);
  };

  const handleReorderButtonClick = () => {
    toggleRedording();
  };

  const handleDoneButtonClick = async () => {
    if (data) {
      const uids = data.map((item) => item.key);
      const response = await updateDesignationOrderMutation({
        designation: {
          uids: uids,
        },
      });

      const { data: responseData } = response;
      if (responseData?.success) {
        toggleRedording();
      }
    }
  };
  const handleCancelButtonClick = () => {
    setIsReordering(false);
  };

  const formik = useFormik({
    initialValues: designationInitialValues,
    validationSchema: designationValidationSchemas,
    onSubmit: (values) => handleOnSubmit(values),
  });

  return (
    <DesignationComponent
      formik={formik}
      data={data || []}
      dataSource={fetchDesignation?.data || []}
      isModalOpen={isModalOpen}
      toggleModalOpen={toggleModalOpen}
      handleFormSubmit={handleFormSubmit}
      isReordering={isReordering}
      isLoading={isLoading}
      handleRowReorder={handleRowReorder}
      handleReorderButtonClick={handleReorderButtonClick}
      handleDoneButtonClick={handleDoneButtonClick}
      handleCancelButtonClick={handleCancelButtonClick}
    />
  );
};

export default DesignationContainer;
