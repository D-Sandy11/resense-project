import React, { useEffect, useState } from "react";

import { humanizeText } from "@/utils/textUtils";
import { ACTIVE, GREEN, INACTIVE, INVITATION_SENT, RED, YELLOW } from "@/features/Settings/constants";

interface IStatusTagComponent {
  item: string;
}

// TODO:  Moving this to common folder
const StatusTagComponent: React.FC<IStatusTagComponent> = ({ item }) => {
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
        setStatus(YELLOW);
        break;
      default:
        break;
    }
  }, [item]);

  return <div title={humanizeText(item || "")} className="status" style={{ backgroundColor:`${status}`}}></div>;
};

export default StatusTagComponent;
