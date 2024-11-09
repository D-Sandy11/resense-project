import { AntdFlex, AntdTypography } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import { humanizeText } from "@/utils/textUtils";


const StatusIndicators = () => {
    return (
      <AntdFlex align="center" gap={10}>
        <div title={humanizeText("active")} className="status _green"></div>
        <AntdTypography>{translator("settings.status.active")}</AntdTypography>
  
        <div title={humanizeText("invitationExpired")} className="status _yellow"></div>
        <AntdTypography>{translator("settings.status.invitationExpired")}</AntdTypography>
  
        <div title={humanizeText("inactive")} className="status _red"></div>
        <AntdTypography>{translator("settings.status.inactive")}</AntdTypography>
      </AntdFlex>
    );
};

export default StatusIndicators;