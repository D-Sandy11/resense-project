import React, { useState } from "react";
import ProgramListComponent from "@/features/Settings/Programs/compontents/ProgramList/ProgramListComponent";

const ProgramListContainer: React.FC = () => {
  const [isProdgramInfoModalOpen, setIsProdgramInfoModalOpen] = useState(false);
  const toggleProdgramInfoModalOpen = () => setIsProdgramInfoModalOpen(!isProdgramInfoModalOpen);

  const handleDraft = () => {
    console.log("handleDraft");
  };
  const handleFormSubmit = () => {};
  return (
    <ProgramListComponent
      toggleProdgramInfoModalOpen={toggleProdgramInfoModalOpen}
      isProdgramInfoModalOpen={isProdgramInfoModalOpen}
      handleDraft={handleDraft}
      handleFormSubmit={handleFormSubmit}
    />
  );
};

export default ProgramListContainer;
