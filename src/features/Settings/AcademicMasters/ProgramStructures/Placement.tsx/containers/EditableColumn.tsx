import React, { memo } from "react";
import { AntdSelect, AntdOption, AntdForm } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";

import { VIEW } from "@/features/Settings/constants";

interface IsEditableColumnProps {
  term: string;
  index: number;
  options: string[];
  handleTermChange: (value: string, id: number) => void;
  termId: number;
  selctedAction: string | null;
}

const EditableColumn: React.FC<IsEditableColumnProps> = ({
  term,
  index,
  options,
  handleTermChange,
  termId,
  selctedAction,
}) => {
  return (
    <AntdForm.Item>
      <AntdSelect
        defaultValue={term}
        placeholder={translator("settings.academicMasters.programStructure.selectOption")}
        onChange={(value) => handleTermChange(value, termId)}
        disabled={index === 0 || selctedAction === VIEW || options.length === 0}
      >
        {options.map((optionTerm, i) => (
          <AntdOption value={optionTerm} key={i}>
            {optionTerm}
          </AntdOption>
        ))}
      </AntdSelect>
    </AntdForm.Item>
  );
};

const MemoizedEditableColumn = memo(EditableColumn);

export default MemoizedEditableColumn;
