/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import ProgramListComponent from "../components/ProgramListComponent";

const ProgramsListContainer: React.FC<any> = ({ type }) => {
  console.log(type);
  //TODO: Fetch data from backend according to type and pass it on to the list component
  return <ProgramListComponent />;
};

export default ProgramsListContainer;
