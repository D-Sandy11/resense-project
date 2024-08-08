/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import ProgramListComponent from "../../SharedComponents/ProgramListComponent";

const ProgramsListContainer: React.FC<any> = ({ type, programList, organisationType }) => {
  return <ProgramListComponent type={type} programList={programList} organisationType={organisationType} />;
};

export default ProgramsListContainer;
