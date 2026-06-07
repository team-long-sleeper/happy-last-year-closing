import { create } from 'zustand';

type ContactDataState = {
  selectedContacts: string[];
};

type ContactDataStateAction = {
  selectContacts: (id: string) => void;
  cancelSelect: (id: string) => void;
  resetData: () => void;
};

const initialState = {
  selectedContacts: [],
};
const useContactDataStore = create<ContactDataState & ContactDataStateAction>((set) => ({
  ...initialState,
  selectContacts: (id: string) =>
    set((state) => {
      console.log(id);
      console.log(state.selectedContacts);
      return { selectedContacts: [...state.selectedContacts, id] };
    }),
  cancelSelect: (id: string) =>
    set((state) => {
      return { selectedContacts: state.selectedContacts.filter((c) => c !== id) };
    }),
  resetData: () => set({ ...initialState }),
}));

export default useContactDataStore;
