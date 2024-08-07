import { useState } from "react";
import BoardOfStudiesComponent from "../components";
import { AntdForm } from "@/core/AntdWrappers";
import { mock_data } from "../utils";

const BoardOfStudies = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = AntdForm.useForm();

  const toggleModalOpen = () => setIsModalOpen(!isModalOpen);

  const handleOnCancel = () => {
    toggleModalOpen();
  };

  // const handleOnSubmit = async (values: IBoardOfStudies) => {
  //   toggleModalOpen();
  // };

  const handleFormSubmit = () => {
    form.validateFields().catch((info) => console.log("Validate Failed:", info));
  };

  return (
    <BoardOfStudiesComponent
      form={form}
      isModalOpen={isModalOpen}
      dataSource={mock_data}
      toggleModalOpen={toggleModalOpen}
      handleFormSubmit={handleFormSubmit}
      handleOnCancel={handleOnCancel}
    />
  );
};

export default BoardOfStudies;
