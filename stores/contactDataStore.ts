import { ContactListItem } from '@type/contacts.type';
import { create } from 'zustand';

type ContactDataState = {
  selectedContacts: Map<string, ContactListItem>;
};

type ContactDataStateAction = {
  selectContacts: (contact: ContactListItem) => void;
  cancelSelect: (id: string) => void;
  resetData: () => void;
};

const initialState = {
  selectedContacts: new Map(),
};
const useContactDataStore = create<ContactDataState & ContactDataStateAction>((set) => ({
  ...initialState,
  selectContacts: (contact: ContactListItem) =>
    set((state) => {
      const newList = new Map(state.selectedContacts);
      newList.set(contact.id, contact);
      return { selectedContacts: newList };
    }),
  cancelSelect: (id: string) =>
    set((state) => {
      const newList = new Map(state.selectedContacts);
      newList.delete(id);
      return { selectedContacts: newList };
    }),
  resetData: () => set({ ...initialState }),
}));

export default useContactDataStore;
