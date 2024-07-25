import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";

import DesignationComponent from "@/features/Employees/EmployeesSettings/Masters/Designation/components/index";

import {
  useAddDesignationMutation,
  useListDesignationQuery,
  useUpdateDesignationOrderMutation,
} from "@/features/Employees/EmployeesSettings/Masters/Designation/api";
import employeeApi from "@/features/Employees/EmployeesRecords/api";
import { useAppDispatch } from "@/redux/reduxHooks";

import {
  designationInitialValues,
  designationValidationSchemas,
} from "@/features/Employees/EmployeesSettings/Masters/Designation/utils";

import {
  IDataType,
  IDesignationData,
  IDesignationType,
} from "@/features/Employees/EmployeesSettings/Masters/employee_masters";

const DesignationContainer: React.FC = () => {
  const dispatch = useAppDispatch();
  const {
    data: {
      attributes: { org_uid },
    },
  } = useAppSelector((state: RootState) => state.login);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModalOpen = () => setIsModalOpen(!isModalOpen);

  const [data, setData] = useState<IDataType[]>();
  const [isReordering, setIsReordering] = useState(false);
  const toggleReordering = () => setIsReordering(!isReordering);

  const [addDesignationMutation] = useAddDesignationMutation();
  const [updateDesignationOrderMutation] = useUpdateDesignationOrderMutation();

  const [reload, setReload] = useState(false);

  const { data: fetchDesignation, isLoading, refetch: refetchData } = useListDesignationQuery();

  useEffect(() => {
    refetchData();
  }, [org_uid]);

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
      dispatch(employeeApi.util.invalidateTags(["employeeDropdownList"]));
    }
  };

  const handleFormSubmit = () => {
    formik.handleSubmit();
  };

  useEffect(() => {
    const transformedData: IDataType[] = fetchDesignation?.data.map((item: IDesignationData) => ({
      key: item?.attributes?.uid,
      designation: item?.attributes?.designation,
    }));
    setData(transformedData);
  }, [fetchDesignation?.data, reload]);

  const handleRowReorder = (reorderedData: IDataType[]) => {
    setData(reorderedData);
  };

  const handleReorderButtonClick = () => {
    toggleReordering();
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
        toggleReordering();
      }
    }
  };

  const handleCancelButtonClick = () => {
    setIsReordering(false);
    setReload((prev) => !prev);
  };

  const handleOnCancel = () => {
    toggleModalOpen();
    formik.resetForm();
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
      handleOnCancel={handleOnCancel}
    />
  );
};

export default DesignationContainer;
