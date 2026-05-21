export type StudioActionState = {
  status: "idle" | "success" | "error";
  message: string;
};

export const initialStudioActionState: StudioActionState = {
  status: "idle",
  message: "",
};
