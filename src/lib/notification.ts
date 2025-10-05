import { toast } from "sonner";

export const showSuccess = (message: string): void => {
  toast.success(message, {
    duration: 5000,
  });
};

export const showError = (message: string): void => {
  toast.error(message, {
    duration: 5000,
  });
};
