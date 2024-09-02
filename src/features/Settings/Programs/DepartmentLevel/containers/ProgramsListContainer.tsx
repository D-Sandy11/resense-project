import React from "react";

import ProgramListComponent from "../../SharedComponents/ProgramListComponent";

import { IProgramListing } from "../../program";
import { ISelectOption } from "@/features/Settings/settings";

interface IProgramListContainer {
  type: string;
  programList: IProgramListing[];
  organisationType: string;
  departmentsList: ISelectOption[];
  programTypesList: ISelectOption[];
}
const ProgramsListContainer: React.FC<IProgramListContainer> = ({
  type,
  programList,
  organisationType,
  departmentsList,
  programTypesList,
}) => {
  return (
    <ProgramListComponent
      type={type}
      programList={programList}
      organisationType={organisationType}
      departmentsList={departmentsList}
      programTypesList={programTypesList}
    />
  );
};

export default ProgramsListContainer;
