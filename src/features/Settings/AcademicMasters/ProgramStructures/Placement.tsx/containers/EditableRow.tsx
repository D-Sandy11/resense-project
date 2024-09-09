import React from "react";

import EditableColumn from "@/features/Settings/AcademicMasters/ProgramStructures/Placement.tsx/containers/EditableColumn";

import { AntdCol, AntdForm, AntdRow, AntdTypography } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";

import { IPlacementData } from "@/features/Settings/AcademicMasters/ProgramStructures/programStructure";

interface IsEditableRowProps {
  index: number;
  placementData: IPlacementData;
  terms: string[];
  options: string[];
  selctedAction: string | null;
  handleTermChange: (value: string, id: number) => void;
  termData: { uid: string; term_name: string; term_ay: number }[];
}

const EditableRow: React.FC<IsEditableRowProps> = ({
  placementData,
  terms,
  options,
  selctedAction,
  handleTermChange,
  termData,
  index,
}) => {
  return (
    <AntdForm key={index}>
      <AntdForm.List name={`terms-${placementData.key}`}>
        {() => (
          <>
            {terms.map((term, index) => {
              const termId = termData.length - terms.length + index;

              // // Pass options only to Term-2
              // const termOptions = index === 1 ? options : [];
              // Conditionally check if Term-1 and Term-3 are the same
              const isTerm1AndTerm3Same = terms[0] === terms[2];

              // If Term-1 and Term-3 are the same, set Term-2 to the same value and disable its options
              const termValue = index === 1 && isTerm1AndTerm3Same ? terms[0] : term;

              // Pass options only to Term-2, unless Term-1 and Term-3 are the same
              const termOptions = index === 1 && !isTerm1AndTerm3Same ? options : [];

              return (
                <AntdRow key={`${placementData.key}-${index}`} gutter={16} align="middle">
                  <AntdCol>
                    <AntdTypography.Text>
                      {translator("settings.academicMasters.programStructure.term")}-{index + 1}
                    </AntdTypography.Text>
                  </AntdCol>
                  <AntdCol flex="auto">
                    <EditableColumn
                      term={termValue}
                      index={index}
                      options={termOptions}
                      handleTermChange={handleTermChange}
                      termId={termId}
                      selctedAction={selctedAction}
                    />
                  </AntdCol>
                </AntdRow>
              );
            })}
          </>
        )}
      </AntdForm.List>
    </AntdForm>
  );
};

export default EditableRow;
