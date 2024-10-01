import React, { useState } from "react";
import BOSMinorsBody from "../component/BOSMinorBody";
import { AntdForm } from "@/core/AntdWrappers";

const BOSMinorsContainer: React.FC = () => {
  const [bos_minors_form] = AntdForm.useForm();
  const [isModalOpenBOSMinors, setIsModalOpenBOSMinors] = useState(false);

  const toggleModalOpenBOSMinors = () => setIsModalOpenBOSMinors(!isModalOpenBOSMinors);

  const handleOnCancelBOSMinors = () => {
    toggleModalOpenBOSMinors();
    bos_minors_form.resetFields();
  };

  return (
    <BOSMinorsBody
      isModalOpenBOSMinors={isModalOpenBOSMinors}
      bos_minors_form={bos_minors_form}
      handleOnCancel={handleOnCancelBOSMinors}
      toggleModalOpen={toggleModalOpenBOSMinors}
    />
  );
};

export default BOSMinorsContainer;
