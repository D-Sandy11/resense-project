/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";
import { useFetchAdditionalProgramDetailsQuery, useFetchProgramStructureQuery } from "../../api";
import QualificationModal from "../components/QualificationModal";
import { skipToken } from "@reduxjs/toolkit/query";
import { FORM_KEYS } from "../../constants";

const { PROGRAM_TYPE, PROGRAM_STRUCTURE, MULTIPLE_EXIT, HONORS, DOUBLE_MINOR, IS_MAP_TO_BOS_PROGRAM, BOS_PROGRAM } =
  FORM_KEYS;

const QualificationContainer: React.FC<any> = ({ form, isViewMode, isDraft }) => {
  const { data: additionalProgramList } = useFetchAdditionalProgramDetailsQuery({});

  const [selectedProgramType] = useState<string | null>(form.getFieldValue(PROGRAM_TYPE) || null);
  const [yearRadioValues, setYearRadioValues] = useState<any>({});
  const [multipleExit, setMultipleExit] = useState(form.getFieldValue(MULTIPLE_EXIT));

  //const [qualificationTitleData, setQualificationTitleData] = useState([]);

  const { data } = useFetchProgramStructureQuery(
    form.getFieldValue(PROGRAM_STRUCTURE)
      ? {
          uid: form.getFieldValue(PROGRAM_STRUCTURE),
        }
      : skipToken,
  );
  const aePatternData = data?.data?.attributes.ae_pattern;

  const isMappedWithBosProgram =
    form.getFieldValue(IS_MAP_TO_BOS_PROGRAM) == true && form.getFieldValue(BOS_PROGRAM) !== "";

  console.log("isMappedWithBosProgram in third step", isMappedWithBosProgram);

  // Using this for Saving data on handle save of Editable Table
  const handleSave = (row: any, fieldName: string) => {
    const currentData = form.getFieldValue(fieldName) || [];
    const existingIndex = currentData.findIndex((item: any) => item.key === row.key);
    const isBasic = fieldName !== HONORS && fieldName !== DOUBLE_MINOR;
    const isMultipleExit = form.getFieldValue(MULTIPLE_EXIT) !== "b_no";

    const newRow = {
      ...row,
      is_basic: isBasic,
      to_delete: false, // for handling delete  we are adding this.
      applicable_for_class: isMultipleExit ? (isBasic ? fieldName : null) : null,
      multiple_exit: form.getFieldValue(MULTIPLE_EXIT),
      advanced_qual_title_type: fieldName === HONORS || fieldName === DOUBLE_MINOR ? fieldName : null,
      // advanced_qual_title_type: isMultipleExit
      //   ? fieldName === HONORS || fieldName === DOUBLE_MINOR
      //     ? fieldName
      //     : null
      //   : fieldName === HONORS || fieldName === DOUBLE_MINOR
      //     ? fieldName
      //     : null,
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

  const handleYearRadioChange = (index: number, value: string) => {
    setYearRadioValues((prev: any) => ({ ...prev, [`yearRadio${index + 1}`]: value }));
  };

  useEffect(() => {
    // Initialize yearRadioValues with default values
    const initialYearRadioValues = aePatternData?.reduce((acc: any, _item: any, index: number) => {
      const radioFieldName = `yearRadio${index + 1}`;
      acc[radioFieldName] =
        form.getFieldValue(radioFieldName) !== undefined ? form.getFieldValue(radioFieldName) : "b_no";
      return acc;
    }, {});

    setYearRadioValues(initialYearRadioValues);

    // Set form initial values
    form.setFieldsValue(initialYearRadioValues);
  }, [aePatternData, setYearRadioValues, form]);

  return (
    <QualificationModal
      form={form}
      selectedProgramType={selectedProgramType}
      aePatternData={aePatternData}
      additionalProgramList={additionalProgramList?.data?.program_requirement_list}
      handleSave={handleSave}
      handleDelete={handleDelete}
      isViewMode={isViewMode}
      yearRadioValues={yearRadioValues}
      handleYearRadioChange={handleYearRadioChange}
      multipleExit={multipleExit}
      setMultipleExit={setMultipleExit}
      isDraft={isDraft}
    />
  );
};

export default QualificationContainer;
