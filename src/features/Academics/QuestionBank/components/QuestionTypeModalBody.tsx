import React, { useState } from "react";

import { AntdRow, AntdCol, AntdSelect, AntdFlex, AntdButton, Steps } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import { IQuestionTypeModalBody } from "../QuestionBank";

const QuestionTypeModalBody: React.FC<IQuestionTypeModalBody> = ({
  questionTypes,
  handleSelectChange,
  onDropdownChange,
}) => {
  const [selectedQuestionType, setSelectedQuestionType] = useState<string | undefined>(undefined);

  const handleSelect = (value: string) => {
    setSelectedQuestionType(value);
    onDropdownChange(value);
  };

  return (
    <AntdFlex vertical gap={20} className="flex-1 ovf-y pt-0.25 px-0.75">
      <AntdFlex className="rs-org-steps-wrap py-1">
        <Steps
          className="rs-org-steps align-center jst-center"
          size="small"
          current={0}
          items={[
            { title: translator("questionBank.modal.selectQuestionType") },
            { title: translator("questionBank.modal.addQuestionContent") },
          ]}
        />
      </AntdFlex>
      <AntdRow gutter={16}>
        <AntdCol span={6}>
          <CustomAsteriskMark value={translator("questionBank.questionType")} />
          <AntdSelect
            placeholder={translator("questionBank.selectQuestionType")}
            className="wp100"
            options={questionTypes}
            onChange={handleSelect}
          />
        </AntdCol>
      </AntdRow>
      <AntdFlex>
        <AntdButton
          type="primary"
          onClick={handleSelectChange}
          disabled={!selectedQuestionType} // Disable button if no option is selected
        >
          {translator("questionBank.save")}
        </AntdButton>
      </AntdFlex>
    </AntdFlex>
  );
};

export default QuestionTypeModalBody;
