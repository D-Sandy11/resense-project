/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";
import { useFetchAdditionalProgramDetailsQuery, useFetchProgramStructureQuery } from "../../api";
import QualificationModal from "../../SharedComponents/QualificationModal";
import { skipToken } from "@reduxjs/toolkit/query";
import { FORM_KEYS } from "../../constants";

const { PROGRAM_TYPE, PROGRAM_STRUCTURE, MULTIPLE_EXIT, HONORS, DOUBLE_MINOR } = FORM_KEYS;

const QualificationContainer: React.FC<any> = ({ form, isViewMode }) => {
  const { data: additionalProgramList } = useFetchAdditionalProgramDetailsQuery({});

  const [selectedProgramType] = useState<string | null>(form.getFieldValue(PROGRAM_TYPE) || null);

  //const [qualificationTitleData, setQualificationTitleData] = useState([]);

  const { data } = useFetchProgramStructureQuery(
    form.getFieldValue(PROGRAM_STRUCTURE)
      ? {
          uid: form.getFieldValue(PROGRAM_STRUCTURE),
        }
      : skipToken,
  );
  const aePatternData = data?.data?.attributes.ae_pattern;

  // Using this for Saving data on handle save of Editable Table
  const handleSave = (row: any, fieldName: string) => {
    const currentData = form.getFieldValue(fieldName) || [];
    const existingIndex = currentData.findIndex((item: any) => item.key === row.key);
    const isBasic = fieldName !== HONORS && fieldName !== DOUBLE_MINOR;
    const isMultipleExit = form.getFieldValue(MULTIPLE_EXIT) !== "b_no";

    const newRow = {
      ...row,
      is_basic: isBasic,
      applicable_for_class: isMultipleExit ? (isBasic ? fieldName : null) : null,
      multiple_exit: form.getFieldValue(MULTIPLE_EXIT),
      advanced_qual_title_type: isMultipleExit
        ? fieldName === HONORS || fieldName === DOUBLE_MINOR
          ? fieldName
          : null
        : null,
    };

    let updatedDataSource;
    if (existingIndex >= 0) {
      updatedDataSource = currentData.map((item: any, index: number) =>
        index === existingIndex ? { ...item, ...newRow } : item,
      );
    } else {
      updatedDataSource = [...currentData, newRow];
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
    <QualificationModal
      form={form}
      selectedProgramType={selectedProgramType}
      aePatternData={aePatternData}
      additionalProgramList={additionalProgramList?.data?.program_requirement_list}
      handleSave={handleSave}
      handleDelete={handleDelete}
      isViewMode={isViewMode}
    />
  );
};

export default QualificationContainer;
