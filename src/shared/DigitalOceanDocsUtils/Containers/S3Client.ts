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
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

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

  public async uploadFile(path: string, file: File): Promise<string> {
    const params = {
      ACL: "private" as ObjectCannedACL,
      Bucket: this.bucketName,
      Key: path,
      Body: file,
    };

    const put = new PutObjectCommand(params);
    console.log("put in class", put);
    const data = await this.send(put);
    return data.ETag || "";
  }

  public async viewFile(keyName: string): Promise<void> {
    const params = {
      Bucket: this.bucketName,
      Key: keyName,
    };

    const command = new GetObjectCommand(params);
    const url = await getSignedUrl(this.s3Client, command, { expiresIn: 3600 });

    const fileExtension = keyName.split(".").pop()?.toLowerCase();

    if (["pdf", "png", "jpg", "jpeg", "gif"].includes(fileExtension ?? "")) {
      // Open in a new window
      const fileWindow = window.open(url, "_blank");
      if (fileWindow) {
        fileWindow.document.title = keyName;
      }
    } else {
      // Prompt the user to download or open the file
      if (window.confirm(`Do you want to open ${keyName}?`)) {
        window.open(url, "_blank");
      }
    }
  }

  public async downloadFile(keyName: string): Promise<void> {
    const params = {
      Bucket: this.bucketName,
      Key: keyName,
    };

    const command = new GetObjectCommand(params);
    const url = await getSignedUrl(this.s3Client, command, { expiresIn: 3600 });
    window.open(url, "_blank");
  }

  public async listFiles(): Promise<(string | undefined)[]> {
    const params = {
      Bucket: this.bucketName,
    };

    const data = await this.send(new ListObjectsCommand(params));
    return data.Contents ? data.Contents.map((obj: S3Object) => obj.Key) : [];
  }

  public async deleteFile(keyName: string): Promise<void> {
    const params = {
      Bucket: this.bucketName,
      Key: keyName,
    };

    await this.send(new DeleteObjectCommand(params));
  }
}

export const s3ClientSingleton = S3ClientSingleton.getInstance();
