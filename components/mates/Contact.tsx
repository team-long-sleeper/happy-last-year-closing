import { ContactListItem } from '@type/contacts.type';
import ContactRow from './ContactRow';
import GroupRow from './GroupRow';

interface ContactProps {
  item: ContactListItem;
  selected?: boolean;
  onClick?: () => void;
}

export default function Contact({ item, selected, onClick }: ContactProps) {
  if (item.type === 'group') {
    return <GroupRow item={item} onClick={onClick} />;
  }
  return <ContactRow item={item} selected={selected} onClick={onClick} />;
}
