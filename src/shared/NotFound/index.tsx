import { AntdResult } from "@/core/AntdWrappers";

import translator from "@/i18n/translator";

const NotFound = () => {
  return <AntdResult status="404" title={translator("error.notFound")} />;
};

export default NotFound;
