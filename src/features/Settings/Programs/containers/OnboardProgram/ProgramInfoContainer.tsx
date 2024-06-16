import React, { useState } from "react";
import ProgramOnboard from "@/features/Settings/Programs/compontents/OnboardProgram/index";
import { RadioChangeEvent } from "antd";
import { cbcElectiveSystem } from "@/features/Settings/Programs/utils";

const ProgramInfoContainer = () => {
  const [cbcSelected, setCbcSelected] = useState(false);
  const { YES } = cbcElectiveSystem;

  const handleCbcChange = (e: RadioChangeEvent) => {
    setCbcSelected(e.target.value === YES);
  };

  return <ProgramOnboard cbcSelected={cbcSelected} handleCbcChange={handleCbcChange} />;
};

export default ProgramInfoContainer;
