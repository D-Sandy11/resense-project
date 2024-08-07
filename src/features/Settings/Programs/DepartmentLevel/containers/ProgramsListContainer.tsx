/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import ProgramListComponent from "../../SharedComponents/ProgramListComponent";
import { useFetchProgramListQuery } from "../../api";
import { fetchSelectedProgramType } from "../../utils";

const ProgramsListContainer: React.FC<any> = ({ type }) => {
  // Query to fetch program list
  const { data } = useFetchProgramListQuery({
    filter: {
      status: fetchSelectedProgramType(type),
    },
  });

  //TODO: Fetch data from backend according to type and pass it on to the list component
  return <ProgramListComponent programList={data} />;
};

export default ProgramsListContainer;
