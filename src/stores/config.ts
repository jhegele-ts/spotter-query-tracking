import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

export type State = {
  disableSpotter: boolean;
};

export type Actions = {
  setDisableSpotter: (disabled: boolean) => void;
};

const initState: State = {
  disableSpotter: false,
};

export const useConfigStore = create<State & Actions>()(
  immer((set) => ({
    ...initState,
    setDisableSpotter: (disabled) =>
      set((state) => {
        state.disableSpotter = disabled;
      }),
  })),
);
