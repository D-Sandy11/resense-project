import React from "react";
import InactiveToolsComponent from "../components/InactiveToolsComponent";
import { useFetchToolListQuery } from "@/features/Academics/EvaluationTools/Tools/api";

const InactiveToolsContainer: React.FC = () => {
  const is_active = false;
  //   const [is_active, setIsActive] = useState<boolean>(true);
  // const [eduLevel, setEduLevel] = useState<string>("");

  const { data: toolsList } = useFetchToolListQuery({ is_active });

  return <InactiveToolsComponent data={toolsList?.data} />;
};

export default InactiveToolsContainer;
