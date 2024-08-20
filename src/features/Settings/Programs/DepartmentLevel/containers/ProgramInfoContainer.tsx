/* eslint-disable @typescript-eslint/no-explicit-any */
import { PROGRAM_TYPES } from "@/features/Settings/constants";
import ProgramInfoModal from "../../SharedComponents/ProgramInfoModal";
import { useFetchProgramStructureConstantsQuery } from "@/features/Settings/AcademicMasters/ProgramStructures/api";
import React from "react";
import { useValidateProgramNameMutation } from "../../api";
import { FORM_KEYS } from "../../constants";
import { IErrorResponse } from "@/features/Settings/settings";

const ProgramInfoContainer: React.FC<any> = ({ form }) => {
  console.log(form);

  // Query to fetch system constants
  const { data: systemConstantsData } = useFetchProgramStructureConstantsQuery({
    value: [PROGRAM_TYPES],
  });

  const programTypesOptions = systemConstantsData?.data?.[PROGRAM_TYPES];

  // Update faculty of study mutation
  const [validateProgramNameMutation] = useValidateProgramNameMutation();

  const handleOnProgramName = async (event: any) => {
    const programName = event.target.value;
    const response = await validateProgramNameMutation({
      programs: {
        name: programName,
      },
    });

    if (response?.data?.success) {
      form.setFieldValue(FORM_KEYS.PROGRAM_NAME, programName);
    } else {
      const error = response.error as IErrorResponse;
      form.setFields([
        {
          name: FORM_KEYS.PROGRAM_NAME,
          errors: [`${error.data.base[0] || "Something went wrong"}`],
        },
      ]);
    }
  };

  return <ProgramInfoModal programTypesOptions={programTypesOptions} handleOnProgramName={handleOnProgramName} />;
};

export default ProgramInfoContainer;
