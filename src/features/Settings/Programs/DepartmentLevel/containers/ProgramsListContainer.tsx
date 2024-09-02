/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import ProgramListComponent from "../../SharedComponents/ProgramListComponent";

const ProgramsListContainer: React.FC<any> = ({ type, programList, organisationType, departmentsList }) => {
  return (
    <ProgramListComponent
      type={type}
      programList={programList}
      organisationType={organisationType}
      departmentsList={departmentsList}
    />
  );
};

export default ProgramsListContainer;
