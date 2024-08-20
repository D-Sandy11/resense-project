import React from "react";
import ActiveToolsComponent from "../components/ActiveToolsComponent";
import { useFetchToolListQuery } from "@/features/Academics/EvaluationTools/Tools/api";

const ActiveToolsContainer: React.FC = () => {
  const is_active = true;
  //   const [is_active, setIsActive] = useState<boolean>(true);
  // const [eduLevel, setEduLevel] = useState<string>("");

  const { data: toolsList, isLoading } = useFetchToolListQuery({ is_active });

  return <ActiveToolsComponent data={toolsList?.data} isLoading={isLoading} />;
};

export default ActiveToolsContainer;
