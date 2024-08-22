/* eslint-disable react/prop-types */

import { AntdRow, AntdCol, AntdSelect, AntdFlex, AntdButton } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import { IQuestionTypeModalBody } from "../QuestionBank";

const QuestionTypeModalBody: React.FC<IQuestionTypeModalBody> = ({
  questionTypes,
  handleSelectChange,
  onDropdownChange,
}) => {
  return (
    <AntdFlex vertical gap={20} className="flex-1 ovf-y pt-0.25 px-0.75">
      <AntdRow gutter={16}>
        <AntdCol span={6}>
          <CustomAsteriskMark value={translator("questionBank.questionType")} />
          <AntdSelect
            placeholder={translator("questionBank.selectQuestionType")}
            className="wp100"
            options={questionTypes}
            onChange={onDropdownChange}
          />
        </AntdCol>
      </AntdRow>
      <AntdFlex>
        <AntdButton type="primary" onClick={handleSelectChange}>
          {translator("questionBank.save")}
        </AntdButton>
      </AntdFlex>
    </AntdFlex>
  );
};
export default QuestionTypeModalBody;
