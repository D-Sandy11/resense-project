/* eslint-disable @typescript-eslint/no-explicit-any */
import ProgramInfoModal from "../../SharedComponents/ProgramInfoModal";

// eslint-disable-next-line react/prop-types
const ProgramInfoContainer: React.FC<any> = ({ next, form }) => {
  const handleOnSubmit = () => {
    console.log("here");
    next();
  };

  return (
    <ProgramInfoModal
      form={form}
      initialValues={{}}
      formName={"programInfo"}
      handleOnSubmit={handleOnSubmit}
      handleOnNameSubmit={() => {}}
    />
  );
};

export default ProgramInfoContainer;
