import { AntdResult } from "@/core/AntdWrappers";

import translator from "@/i18n/translator";

const UnderDevelopmentPage = () => {
  return <AntdResult title={translator("underDevelopment")} />;
};

export default UnderDevelopmentPage;
