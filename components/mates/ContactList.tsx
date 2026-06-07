import { ContactSection } from '@type/mates.types';
import Contact from './Contact';

interface ContactListProps {
  item: ContactSection[];
}

export default function ContactList({ item }: ContactListProps) {
  return (
    <div>
      {item.map((contact, index) => {
        return (
          <div key={index}>
            <div className="pt-8 pb-4 ml-4">
              <div className="bg-primary text-white size-6 text-center rounded-full">
                {contact.key}
              </div>
            </div>
            {contact.items.map((item) => (
              <Contact key={item.id} {...item} />
            ))}
          </div>
        );
      })}
    </div>
  );
}
