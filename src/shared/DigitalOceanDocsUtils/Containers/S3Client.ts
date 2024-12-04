// digital ocean files management

import {
  S3Client,
  PutObjectCommand,
  GetObjectCommand,
  DeleteObjectCommand,
  ListObjectsCommand,
  ObjectCannedACL,
  PutObjectCommandOutput,
  GetObjectCommandOutput,
  DeleteObjectCommandOutput,
  ListObjectsCommandOutput,
  _Object as S3Object,
  HeadObjectCommand,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

import translator from "@/i18n/translator";

class S3ClientSingleton {
  private static instance: S3ClientSingleton | null = null;
  private s3Client: S3Client;

  private spacesEndpoint = import.meta.env.VITE_SPACES_ENDPOINT;
  private region = import.meta.env.VITE_REGION;
  private accessKeyId = import.meta.env.VITE_ACCESS_KEY_ID;
  private secretAccessKey = import.meta.env.VITE_SECRET_ACCESS_KEY;
  public bucketName = import.meta.env.VITE_BUCKET_NAME;

  private constructor() {
    this.s3Client = new S3Client({
      endpoint: this.spacesEndpoint,
      region: this.region,
      credentials: {
        accessKeyId: this.accessKeyId,
        secretAccessKey: this.secretAccessKey,
      },
    });
  }

  public static getInstance(): S3ClientSingleton {
    if (!S3ClientSingleton.instance) {
      S3ClientSingleton.instance = new S3ClientSingleton();
    }

    return S3ClientSingleton.instance;
  }

  // TODO: have to review this send function after demo on 27 May 2024

  // private async send(command: PutObjectCommand): Promise<PutObjectCommandOutput>;
  // private async send(command: GetObjectCommand): Promise<GetObjectCommandOutput>;
  // private async send(command: DeleteObjectCommand): Promise<DeleteObjectCommandOutput>;
  // private async send(command: ListObjectsCommand): Promise<ListObjectsCommandOutput>;
  // private async send(
  //   command: PutObjectCommand | GetObjectCommand | DeleteObjectCommand | ListObjectsCommand,
  // ): Promise<PutObjectCommandOutput | GetObjectCommandOutput | DeleteObjectCommandOutput | ListObjectsCommandOutput> {
  //   return this.s3Client.send(command);
  // }

  private async send(command: PutObjectCommand): Promise<PutObjectCommandOutput>;
  private async send(command: GetObjectCommand): Promise<GetObjectCommandOutput>;
  private async send(command: DeleteObjectCommand): Promise<DeleteObjectCommandOutput>;
  private async send(command: ListObjectsCommand): Promise<ListObjectsCommandOutput>;
  private async send(
    command: PutObjectCommand | GetObjectCommand | DeleteObjectCommand | ListObjectsCommand,
  ): Promise<PutObjectCommandOutput | GetObjectCommandOutput | DeleteObjectCommandOutput | ListObjectsCommandOutput> {
    if (command instanceof PutObjectCommand) {
      return await this.s3Client.send(command);
    } else if (command instanceof GetObjectCommand) {
      return await this.s3Client.send(command);
    } else if (command instanceof DeleteObjectCommand) {
      return await this.s3Client.send(command);
    } else if (command instanceof ListObjectsCommand) {
      return await this.s3Client.send(command);
    } else {
      throw new Error("Unsupported command type");
    }
  }

  // TODO: need to optimize this code again after demo on 27 May 2024

  // private async send(
  //   command: PutObjectCommand | GetObjectCommand | DeleteObjectCommand | ListObjectsCommand,
  // ): Promise<PutObjectCommandOutput | GetObjectCommandOutput | DeleteObjectCommandOutput | ListObjectsCommandOutput> {
  //   if (
  //     command instanceof PutObjectCommand ||
  //     command instanceof GetObjectCommand ||
  //     command instanceof DeleteObjectCommand ||
  //     command instanceof ListObjectsCommand
  //   ) {
  //     return this.s3Client.send(command);
  //   } else {
  //     throw new Error("Unsupported command type");
  //   }
  // }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  public async uploadFile(path: string, file: File | any): Promise<boolean> {
    const params = {
      ACL: "private" as ObjectCannedACL,
      Bucket: this.bucketName,
      Key: path,
      Body: (file.originFileObj || file) as File,
      ContentType: file.type, // Set the correct content type of the file
    };

    try {
      const putCommand = new PutObjectCommand(params);
      const uploadResponse = await this.send(putCommand);

      return [200, 204].includes(uploadResponse.$metadata.httpStatusCode || 0);
    } catch (error) {
      console.log("Error occured while uploading documents", error);

      return false;
    }
  }

  private async generatePresignedUrl(keyName: string, contentDisposition: string): Promise<string> {
    // Fetch the object's metadata first to get the content type
    const headParams = {
      Bucket: this.bucketName,
      Key: keyName,
    };

    const headCommand = new HeadObjectCommand(headParams);
    const metadata = await this.s3Client.send(headCommand);
    const contentType = metadata.ContentType;

    // Create the GetObjectCommand with the appropriate headers
    const getParams = {
      Bucket: this.bucketName,
      Key: keyName,
      ResponseContentType: contentType,
      ResponseContentDisposition: contentDisposition,
    };
    const getCommand = new GetObjectCommand(getParams);

    const url = await getSignedUrl(this.s3Client, getCommand, { expiresIn: 3600 });

    return url;
  }

  private async generateSecurePresignedUrl(
    keyName: string,
    options: {
      disposition?: "inline" | "attachment";
      expiresIn?: number;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      additionalChecks?: (metadata: any) => Promise<boolean>;
    } = {},
  ): Promise<string> {
    try {
      const { disposition = "inline", expiresIn = 60, additionalChecks } = options;

      // Fetch object metadata first
      const headParams = {
        Bucket: this.bucketName,
        Key: keyName,
      };
      const headCommand = new HeadObjectCommand(headParams);
      const metadata = await this.s3Client.send(headCommand);

      // Optional additional security checks
      if (additionalChecks) {
        const passedChecks = await additionalChecks(metadata);
        if (!passedChecks) {
          throw new Error("Additional security checks failed");
        }
      }

      // Generate pre-signed URL
      const getParams = {
        Bucket: this.bucketName,
        Key: keyName,
        ResponseContentDisposition: disposition,
        ResponseContentType: metadata.ContentType,
      };
      const getCommand = new GetObjectCommand(getParams);

      return await getSignedUrl(this.s3Client, getCommand, { expiresIn });
    } catch (error) {
      console.error("Secure URL generation failed", error);
      throw error;
    }
  }

  public async generateSecureDocumentUrl(keyName: string): Promise<string> {
    return this.generateSecurePresignedUrl(keyName, {
      expiresIn: 60, // Short-lived URL
      additionalChecks: async () => true,
    });
  }

  private getFileName(filePath: string) {
    // Split the file path by the slash character
    const parts = filePath.split("/");
    // The last part of the array is the file name
    return parts[parts.length - 1];
  }

  public async viewFile(keyName: string): Promise<void> {
    try {
      const url = await this.generatePresignedUrl(keyName, "inline");

      const fileExtension = keyName.split(".").pop()?.toLowerCase();

      const fileName = this.getFileName(keyName);

      // Prompt the user to download or open the file
      if (window.confirm(`${translator("documents.viewFilePromt")} ${fileName}?`)) {
        if (["pdf", "png", "jpg", "jpeg", "gif"].includes(fileExtension ?? "")) {
          // Open in a new window to view
          const fileWindow = window.open("", "_blank");

          if (fileWindow) {
            fileWindow.location.href = url;
            fileWindow.document.title = fileName;
          } else {
            // Fallback if window couldn't be opened
            window.location.href = url;
          }
        } else {
          window.open(url, "_blank");
        }
      }
    } catch (error) {
      console.error("Error while generating presigned URL for viewing", error);
    }
  }

  public async downloadFile(keyName: string): Promise<void> {
    try {
      const url = await this.generatePresignedUrl(keyName, "attachment");

      const fileName = this.getFileName(keyName);

      if (window.confirm(`${translator("documents.downloadFilePromt")} ${fileName}?`)) {
        window.open(url, "_blank");
      }
    } catch (error) {
      console.error("Error while generating presigned URL for downloading", error);
    }
  }

  public async listFiles(): Promise<(string | undefined)[]> {
    try {
      const params = {
        Bucket: this.bucketName,
      };

      const data = await this.send(new ListObjectsCommand(params));

      return data.Contents ? data.Contents.map((obj: S3Object) => obj.Key) : [];
    } catch (error) {
      console.log("Error in listing files", error);
      return [];
    }
  }

  public async deleteFile(keyName: string): Promise<boolean> {
    try {
      const params = {
        Bucket: this.bucketName,
        Key: keyName,
      };

      const deleteResponse = await this.send(new DeleteObjectCommand(params));

      return [200, 204].includes(deleteResponse.$metadata.httpStatusCode || 0);
    } catch (error) {
      console.log("Error in file delete", error);
      return false;
    }
  }
}

export const s3ClientSingleton = S3ClientSingleton.getInstance();
