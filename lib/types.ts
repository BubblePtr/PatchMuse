export type Role = "user" | "admin";
export type JobStatus = "pending" | "running" | "succeeded" | "failed" | "cancelled";
export type ImageType = "generated" | "uploaded" | "edited" | "variation";
export type Visibility = "private" | "public" | "unlisted";
export type CreditTransactionType =
  | "grant"
  | "consume"
  | "refund"
  | "purchase"
  | "subscription_grant"
  | "admin_adjustment";

export type User = {
  id: string;
  email: string;
  name: string;
  avatarUrl: string;
  role: Role;
  createdAt: string;
  updatedAt: string;
  credits: number;
};

export type Project = {
  id: string;
  userId: string;
  title: string;
  description: string;
  coverImageId: string;
  createdAt: string;
  updatedAt: string;
};

export type Thread = {
  id: string;
  projectId: string;
  userId: string;
  title: string;
  createdAt: string;
  updatedAt: string;
};

export type Message = {
  id: string;
  threadId: string;
  userId: string;
  role: "user" | "assistant" | "system";
  content: string;
  imageIds: string[];
  createdAt: string;
};

export type GenerationJob = {
  id: string;
  userId: string;
  projectId?: string;
  threadId?: string;
  messageId?: string;
  type: "generate" | "edit" | "variation";
  status: JobStatus;
  model: string;
  prompt: string;
  inputImageIds: string[];
  outputImageIds: string[];
  creditCost: number;
  errorMessage?: string;
  createdAt: string;
  completedAt?: string;
};

export type ImageAsset = {
  id: string;
  userId: string;
  sourceJobId?: string;
  parentImageId?: string;
  type: ImageType;
  storageKey: string;
  url: string;
  width: number;
  height: number;
  mimeType: string;
  prompt: string;
  model: string;
  visibility: Visibility;
  favorite: boolean;
  createdAt: string;
};

export type AnnotationShape =
  | {
      id: string;
      type: "brush";
      label: string;
      points: [number, number][];
      color: string;
    }
  | {
      id: string;
      type: "rect";
      label: string;
      x: number;
      y: number;
      width: number;
      height: number;
      color: string;
    };

export type AnnotationDocument = {
  version: "1.0";
  imageId: string;
  canvas: {
    width: number;
    height: number;
  };
  annotations: AnnotationShape[];
};

export type CreditTransaction = {
  id: string;
  userId: string;
  jobId?: string;
  type: CreditTransactionType;
  amount: number;
  balanceAfter: number;
  reason: string;
  createdAt: string;
};

export type ShowcaseItem = {
  id: string;
  userId: string;
  imageId: string;
  slug: string;
  title: string;
  description: string;
  tags: string[];
  promptPublic: boolean;
  status: "pending" | "approved" | "rejected" | "removed";
  likesCount: number;
  viewsCount: number;
  createdAt: string;
  publishedAt?: string;
};

export type ModerationResult = {
  id: string;
  userId: string;
  targetType: "prompt" | "image" | "showcase";
  targetId: string;
  status: "passed" | "flagged" | "blocked";
  categories: string[];
  createdAt: string;
};
