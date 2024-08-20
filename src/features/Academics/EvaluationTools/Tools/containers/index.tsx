// import React, { useEffect, useState } from "react";

import React from "react";
import ToolsComponent from "@/features/Academics/EvaluationTools/Tools/components";
import { useFetchToolListQuery } from "@/features/Academics/EvaluationTools/Tools/api";

const Tools: React.FC = () => {
  // const { data: toolsList } = useFetchToolListQuery({ is_active, edu_level });
  const is_active = true;

  // const [is_active, setIsActive] = useState<boolean>(true);
  // const [eduLevel, setEduLevel] = useState<string>("");

  const { data: activeToolsList } = useFetchToolListQuery({ is_active });
  const { data: inactiveToolsList } = useFetchToolListQuery({ is_active });

  return <ToolsComponent activeData={activeToolsList} inactiveData={inactiveToolsList} />;
};

export default Tools;
