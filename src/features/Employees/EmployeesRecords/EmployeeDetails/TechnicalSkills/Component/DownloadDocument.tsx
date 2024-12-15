import { DownloadOutlined } from "@/core/AntdIconsWrappers";
import { AntdButton, AntdFlex } from "@/core/AntdWrappers";
import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";
import { useLazyListDocumentsQuery } from "@/shared/DigitalOceanDocsUtils/api";
import { SCHEMA_NAMES } from "@/shared/DigitalOceanDocsUtils/constants";
import { s3ClientSingleton } from "@/shared/DigitalOceanDocsUtils/Containers/S3Client";
import { IDownloadDocumentProps } from "../TechnicalSkill";

const DownloadDocument = ({ item }: IDownloadDocumentProps) => {
  const [documentsListTrigger] = useLazyListDocumentsQuery();
  const { data } = useAppSelector((state: RootState) => state.login);

  const getFilePath = async () => {
    if (item) {
      const response = await documentsListTrigger({
        org_uid: data.attributes.org_uid,
        resourceable_type: SCHEMA_NAMES.TECHNICAL_SKILL,
        resourceable_id: item.attributes.uid,
      });
      if (response?.data?.success && response?.data?.data?.[0]?.attributes?.url) {
        handleDownloadFile(response.data.data[0].attributes.url);
      }
    }
  };

  // Download Documents
  const handleDownloadFile = async (filePath: string) => {
    try {
      await s3ClientSingleton.downloadFile(filePath);
    } catch (error) {
      console.log("File download fail");
    }
  };

  const handleDownloadDocument = () => {
    getFilePath();
  };

  return (
    <AntdFlex>
      <AntdButton onClick={() => handleDownloadDocument()}>
        <DownloadOutlined />
      </AntdButton>
    </AntdFlex>
  );
};

export default DownloadDocument;
