export interface SourceTag {
  id: string;
  name: string;
  value: string;
  isInputField: boolean;
  isDisabled: boolean;
  createdAt: number;
  updatedAt: number;
}

export type SourceTagListResponse = {
  success: boolean;
  data: SourceTag[];
  message: string | null;
};

export type SourceTagOneResponse = {
  success: boolean;
  data: SourceTag;
  message: string | null;
};

export type SourceTagDeleteResponse = {
  success: boolean;
  data: null;
  message: string | null;
};

export type SourceTagRequestBody = {
  name: string;
  value?: string;
  isInputField?: boolean;
  isDisabled?: boolean;
};

export type FormMode = "add" | "edit";

export type FormPayload = {
  name: string;
  value: string;
  isInputField: boolean;
  isDisabled: boolean;
};

export type FormModalProps = {
  isOpen: boolean;
  mode: FormMode;
  initial: SourceTag | null;
  submitting?: boolean;
  onClose: () => void;
  onSubmit: (payload: FormPayload) => void | Promise<void>;
};

export type MobileCardProps = {
  tag: SourceTag;
  onEdit: (record: SourceTag) => void;
  onDelete: (record: SourceTag) => void;
};
