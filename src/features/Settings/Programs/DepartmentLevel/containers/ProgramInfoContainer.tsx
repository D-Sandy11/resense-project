/* eslint-disable @typescript-eslint/no-explicit-any */
import ProgramInfoModal from "../../SharedComponents/ProgramInfoModal";

// eslint-disable-next-line react/prop-types
const ProgramInfoContainer: React.FC<any> = ({ form }) => {
  return <ProgramInfoModal form={form} initialValues={{}} formName={"programInfo"} handleOnNameSubmit={() => {}} />;
};

export default ProgramInfoContainer;
