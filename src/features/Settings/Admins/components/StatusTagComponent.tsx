import { useEffect, useState } from "react";

import { AntdTag } from "@/core/AntdWrappers";

import { humanizeText } from "@/utils/textUtils";
import { ACTIVE, BLUE, GREEN, INACTIVE, INVITATION_SENT, RED } from "@/features/Settings/constants";

const StatusTagComponent = ({ item }: { item: string }) => {
  const [status, setStatus] = useState(GREEN);

  useEffect(() => {
    switch (item) {
      case ACTIVE:
        setStatus(GREEN);
        break;
      case INACTIVE:
        setStatus(RED);
        break;
      case INVITATION_SENT:
        setStatus(BLUE);
        break;
      default:
        break;
    }
  }, [item]);

  return <AntdTag color={status}>{humanizeText(item || "")}</AntdTag>;
};

export default StatusTagComponent;
