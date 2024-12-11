import TechnicalSkillCreateEditModal from "./TechnicalSkillCreateEditModal";

export default function TechnicalSkillComponent({ isOpenTechnicalSkillModal }: { isOpenTechnicalSkillModal: boolean }) {
  return (
    <div>
      <TechnicalSkillCreateEditModal isOpenTechnicalSkillModal={isOpenTechnicalSkillModal} />
    </div>
  );
}
