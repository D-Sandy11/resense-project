/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useContext, useEffect, useState } from "react";
import {
  useFetchAffiliationTypeOptionsQuery,
  useFetchCommYearOptionsQuery,
  useFetchEduLevelFacultyCommYearOptionsQuery,
  useFetchProgramQuery,
  useFetchProgramStructureOptionsQuery,
  useFetchProgramStructureQuery,
} from "../../api";
import BatchWiseInfoModal from "../../SharedComponents/BatchWiseInfoModal";
import { skipToken } from "@reduxjs/toolkit/query";
import { FORM_KEYS } from "../../constants";
import { mapResponseInArrayOfObject } from "../../utils";

const { MAP_TO_PARENT_PROGRAM, PROGRAM_STRUCTURE, COMMENCEMENT_YEAR, PROGRAM_AFFILIATION, PROGRAM_INTAKE } = FORM_KEYS;

const BatchWiseInfoContainer: React.FC<any> = ({ form, current }) => {
  console.log("MAP_TO_PARENT_PROGRAM==>" + form.getFieldValue(MAP_TO_PARENT_PROGRAM));

  const isParent = form.getFieldValue(MAP_TO_PARENT_PROGRAM) !== "NA";

  const { data: parentProgramData, isSuccess: parentProgramDataSuccess } = useFetchProgramQuery(
    isParent
      ? {
          uid: form.getFieldValue(MAP_TO_PARENT_PROGRAM), //"6a66874c-6566-4359-940f-68236acde4a0",
        }
      : skipToken,
  );


  // Query to fetch Commencement year  data
  const { data: commencementYearData } = useFetchCommYearOptionsQuery(
    current === 3
      ? {
          year: form.getFieldValue(COMMENCEMENT_YEAR), // "2002-2003"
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

  const handleSave = (row: any, fieldName: string) => {
    console.log("In Handle Save", row, fieldName);
    const currentData = form.getFieldValue(fieldName) || [];
    const existingIndex = currentData.findIndex((item: any) => item.key === row.key);

    let updatedDataSource;
    if (existingIndex >= 0) {
      updatedDataSource = currentData.map((item: any, index: number) =>
        index === existingIndex ? { ...item, ...row } : item,
      );
    } else {
      updatedDataSource = [...currentData, row];
    }

    form.setFieldValue(fieldName, updatedDataSource);
  };

  // Using this for deleting data on handle save of Editable Table
  const handleDelete = (key: string, fieldName: string) => {
    const currentData = form.getFieldValue(fieldName) || [];
    const updatedDataSource = currentData.filter((item: any) => item.key !== key);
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
    />
  );
};

export default BatchWiseInfoContainer;
