/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect } from "react";
import { useFetchAffiliationTypeOptionsQuery, useFetchCommYearOptionsQuery, useFetchProgramQuery } from "../../api";
import BatchWiseInfoModal from "../components/BatchWiseInfoModal";
import { skipToken } from "@reduxjs/toolkit/query";
import { FORM_KEYS } from "../../constants";
import { mapResponseInArrayOfObject } from "../../utils";
import { NA } from "@/features/Settings/constants";

const { MAP_TO_PARENT_PROGRAM, COMMENCEMENT_YEAR, PROGRAM_AFFILIATION, PROGRAM_INTAKE } = FORM_KEYS;

const BatchWiseInfoContainer: React.FC<any> = ({ form, current, isViewMode, isDraft }) => {
  const isParent = form.getFieldValue(MAP_TO_PARENT_PROGRAM) !== NA;

  const { data: parentProgramData, isSuccess: parentProgramDataSuccess } = useFetchProgramQuery(
    isParent
      ? {
          uid: form.getFieldValue(MAP_TO_PARENT_PROGRAM),
        }
      : skipToken,
  );

  // Query to fetch Commencement year  data
  const { data: commencementYearData } = useFetchCommYearOptionsQuery(
    current === 3
      ? {
          year: form.getFieldValue(COMMENCEMENT_YEAR),
        }
      : skipToken,
  );

  // Query to fetch Education level data
  const { data: affiliationTypeData } = useFetchAffiliationTypeOptionsQuery({});

  useEffect(() => {
    if (parentProgramDataSuccess) {
      form.setFieldValue(
        PROGRAM_AFFILIATION,
        mapResponseInArrayOfObject(parentProgramData?.data?.attributes.program_affiliation),
      );
      form.setFieldValue(
        PROGRAM_INTAKE,
        mapResponseInArrayOfObject(parentProgramData?.data?.attributes.program_intake),
      );
    }
  }, [parentProgramData]);

  // Logic to update the current academic year's label to "Present"
  const updatedCommencementYearData = commencementYearData?.data?.academic_years_dropdown.map((item: any) => {
    const currentYear = new Date().getFullYear();
    const currentAcademicYear = `${currentYear}-${String(currentYear + 1).slice(-2)}`;
    return item.value === currentAcademicYear ? { ...item, label: "Present" } : item;
  });

  // Keeping this commented, Old handleSave Logic
  // const handleSave = (row: any, fieldName: string) => {
  //   const currentData = form.getFieldValue(fieldName) || [];

  //   console.log("currentData", currentData);

  //   const existingIndex = currentData.findIndex((item: any) => item.key === row.key);

  //   debugger;
  //   let updatedDataSource;
  //   if (existingIndex >= 0) {
  //     updatedDataSource = currentData.map((item: any, index: number) =>
  //       index === existingIndex ? { ...item, ...row } : item,
  //     );
  //   } else {
  //     updatedDataSource = [...currentData, row];
  //   }

  //   debugger;
  //   form.setFieldValue(fieldName, updatedDataSource);
  // };

  // Using this for deleting data on handle save of Editable Table

  const handleSave = (row: any, fieldName: string) => {
    const currentData = form.getFieldValue(fieldName) || [];
    const existingIndex = currentData.findIndex((item: any) => item.key === row.key);

    let updatedDataSource;

    if (existingIndex >= 0) {
      // Include all items up to and including the existingIndex
      updatedDataSource = currentData
        .slice(0, existingIndex + 1)
        .map((item: any, index: any) => (index === existingIndex ? { ...item, ...row } : item));
    } else {
      // If the item doesn't exist, add it to the end
      updatedDataSource = [...currentData, row];
    }
    form.setFieldValue(fieldName, updatedDataSource);
  };

  const handleDelete = (row: any, fieldName: string) => {
    const currentData = form.getFieldValue(fieldName) || [];
    const updatedDataSource = currentData
      .map((item: any) => {
        if (item.key === row.key) {
          if (item.program_uid) {
            // If the item is an existing entry, mark it as `to_delete`
            return { ...item, to_delete: true };
          } else {
            return null;
          }
        }
        return item;
      })
      .filter((item: any) => item !== null);

    form.setFieldValue(fieldName, updatedDataSource);
  };

  return (
    <BatchWiseInfoModal
      form={form}
      isParent={isParent}
      handleSave={handleSave}
      handleDelete={handleDelete}
      commencementYearData={updatedCommencementYearData}
      affiliationTypeData={affiliationTypeData?.data?.affiliation_type}
      isViewMode={isViewMode}
      isDraft={isDraft}
    />
  );
};

export default BatchWiseInfoContainer;
