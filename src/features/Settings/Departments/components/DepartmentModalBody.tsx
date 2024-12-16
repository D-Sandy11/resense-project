import React from "react";

import { AntdForm } from "@/core/AntdWrappers";

import EditAcademicDeptModal from "@/features/Settings/Departments/components/EditAcademicDeptModal";
import CustomConfirmDeleteModal from "@/shared/CustomConfirmDeleteModal";

import { CLOSE_PROGRAM, DELETE, EDIT } from "@/features/Settings/constants";

import { IDepartmentBodyProps } from "../department2";

const DepartmentModalBody: React.FC<IDepartmentBodyProps> = ({
  formik,
  selectedAction,
  item,
  departmentData,
  eduLevelData,
  commencementYearData,
  facultyData,
  subFacultyData,
  handleFacultyChange,
  handleEduLevelChange,
  educationalUnitData,
  organisationType,
  onEduUnitChanged,
  selectedClubbedVal,
  closureYearDropdownValues,
  handleShowPrefix,
  handleRunProgram,
  handleFirstYearUGDepartmentChanged,
  isOptionTypeUniversity,
}) => {
  return (
    <AntdForm layout="vertical">
      {(selectedAction == EDIT || selectedAction == CLOSE_PROGRAM) && (
        <EditAcademicDeptModal
          handleShowPrefix={handleShowPrefix}
          handleRunProgram={handleRunProgram}
          handleFirstYearUGDepartmentChanged={handleFirstYearUGDepartmentChanged}
          setFieldValue={formik.setFieldValue}
          values={formik.values}
          errors={formik.errors}
          touched={formik.touched}
          handleChange={formik.handleChange}
          departmentData={departmentData}
          eduLevelData={eduLevelData}
          commencementYearData={commencementYearData}
          facultyData={facultyData}
          subFacultyData={subFacultyData}
          handleFacultyChange={handleFacultyChange}
          handleEduLevelChange={handleEduLevelChange}
          educationalUnitData={educationalUnitData}
          selectedAction={selectedAction}
          organisationType={organisationType}
          onEduUnitChanged={onEduUnitChanged}
          selectedClubbedVal={selectedClubbedVal}
          closureYearDropdownValues={closureYearDropdownValues}
          isOptionTypeUniversity={isOptionTypeUniversity}
        />
      )}
      {selectedAction === DELETE && <CustomConfirmDeleteModal value={item?.attributes?.name} />}
    </AntdForm>
  );
};

export default DepartmentModalBody;
