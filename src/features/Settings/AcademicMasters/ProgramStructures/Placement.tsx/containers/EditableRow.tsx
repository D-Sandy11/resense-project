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

              // Pass options only to Term-2
              const termOptions = index === 1 ? options : [];

              return (
                <AntdRow key={`${placementData.key}-${index}`} gutter={16} align="middle">
                  <AntdCol>
                    <AntdTypography.Text>
                      {translator("settings.academicMasters.programStructure.term")}-{index + 1}
                    </AntdTypography.Text>
                  </AntdCol>
                  <AntdCol flex="auto">
                    <EditableColumn
                      term={term}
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
