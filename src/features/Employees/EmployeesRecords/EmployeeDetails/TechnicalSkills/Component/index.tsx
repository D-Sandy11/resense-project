import TechnicalSkillCreateEditModal from "./TechnicalSkillCreateEditModal";

export default function TechnicalSkillComponent({
  isOpenTechnicalSkillModal,
  openTechnicalSkillModal,
}: {
  isOpenTechnicalSkillModal: boolean;
  openTechnicalSkillModal: (flag: boolean) => void;
}) {
  return (
    <div>
      <TechnicalSkillCreateEditModal
        isOpenTechnicalSkillModal={isOpenTechnicalSkillModal}
        openTechnicalSkillModal={openTechnicalSkillModal}
      />
    </div>
  );
}
