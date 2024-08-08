import ProgramInfoModal from "../../SharedComponents/ProgramInfoModal";
import { AntdForm } from "@/core/AntdWrappers";

const ProgramInfoContainer = () => {
  const [form] = AntdForm.useForm();

  return (
    <ProgramInfoModal
      form={form}
      initialValues={{}}
      formName={"programInfo"}
      handleOnSubmit={() => {}}
      handleOnNameSubmit={() => {}}
    />
  );
};

export default ProgramInfoContainer;
