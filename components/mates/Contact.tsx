import useContactDataStore from '@/stores/contactDataStore';
import { ArrowBackIcon, CheckIcon } from '@assets/icons';
import Icon from '@components/common/Icon';
import ProfileImage from '@components/common/profileImage';
import { ContactListItem } from '@type/mates.types';

export default function Contact(props: ContactListItem) {
  const { cancelSelect, selectContacts, selectedContacts } = useContactDataStore();
  const { type, name, profileImage, id } = props;

  const onClickContact = () => {
    if (selectedContacts.includes(id)) {
      cancelSelect(id);
      return;
    } else selectContacts(id);
  };

  if (type === 'group') {
    const { membersCount } = props;
    return (
      <div>
        <div className="flex gap-3 items-center">
          <div className="size-10">
            <ProfileImage size="s" alt={`${name} 그룹 대표 이미지`} src={profileImage} />
          </div>
          <div className="flex gap-2">
            {name}
            {membersCount}
          </div>
        </div>
        <Icon size="s" icon={ArrowBackIcon} />
      </div>
    );
  }
  return (
    <div
      onClick={onClickContact}
      className={`flex  items-center cursor-pointer justify-between border-b border-gray-sub pt-4 pb-3 px-4 ${selectedContacts.includes(id) ? 'bg-gray-sub' : ''}`}
    >
      <div className="flex gap-3 items-center">
        <div className="size-10">
          <ProfileImage size="s" alt={`${name}의 프로필 이미지`} src={profileImage} />
        </div>
        {name}
      </div>
      {selectedContacts.includes(id) && (
        <div className="bg-primary rounded-full size-7.5 flex items-center justify-center">
          <Icon icon={CheckIcon} size="m" iconColor="white" />
        </div>
      )}
    </div>
  );
}
