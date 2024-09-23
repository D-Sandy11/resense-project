import React, { useMemo } from "react";

import EditableColumn from "@/features/Settings/AcademicMasters/ProgramStructures/Placement.tsx/containers/EditableColumn";

import { AntdCol, AntdForm, AntdRow, AntdTypography } from "@/core/AntdWrappers";
import { toRoman } from "@/features/Settings/AcademicMasters/ProgramStructures/utils";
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
  const handleOptions = useMemo(() => {
    return terms.map((term, termIndex) => {
      const termId = termData.length - terms.length + termIndex;
      const isTerm1AndTerm3Same = terms[0] === terms[2];
      const termValue = termIndex === 1 && isTerm1AndTerm3Same ? terms[0] : term;
      const termOptions = termIndex === 1 && !isTerm1AndTerm3Same ? options : [];

      return (
        <AntdRow key={`${placementData.key}-${termIndex}`} align="middle">
          <AntdCol span={8} className="pb-1">
            <AntdTypography.Text>
              {translator("settings.academicMasters.programStructure.term")} {toRoman(termIndex + 1)}
            </AntdTypography.Text>
          </AntdCol>
          <AntdCol span={16} flex="auto">
            <EditableColumn
              term={termValue}
              index={termIndex}
              options={termOptions}
              handleTermChange={handleTermChange}
              termId={termId}
              selctedAction={selctedAction}
            />
          </AntdCol>
        </AntdRow>
      );
    });
  }, [selctedAction]);

  return (
    <AntdForm key={index}>
      <AntdForm.List name={`terms-${placementData.key}`}>{() => handleOptions}</AntdForm.List>
    </AntdForm>
  );
};

export default EditableRow;
