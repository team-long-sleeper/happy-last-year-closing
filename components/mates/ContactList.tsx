import useContactDataStore from '@/stores/contactDataStore';
import { ContactSection } from '@type/contacts.type';
import Contact from './Contact';

interface ContactListProps {
  item: ContactSection[];
}

export default function ContactList({ item }: ContactListProps) {
  const { cancelSelect, selectContacts, selectedContacts } = useContactDataStore();

  return (
    <div>
      {item.map((section, index) => {
        return (
          <div key={index}>
            <div className="pt-8 pb-4 ml-4">
              <div className="bg-primary text-white size-6 text-center rounded-full">
                {section.key}
              </div>
            </div>
            {section.items.map((listItem) => (
              <Contact
                key={listItem.id}
                item={listItem}
                selected={listItem.type === 'contact' && !!selectedContacts.get(listItem.id)}
                onClick={() => {
                  if (listItem.type !== 'contact') return;
                  if (selectedContacts.get(listItem.id)) {
                    cancelSelect(listItem.id);
                  } else {
                    selectContacts(listItem);
                  }
                }}
              />
            ))}
          </div>
        );
      })}
    </div>
  );
}
