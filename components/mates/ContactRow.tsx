import { CheckIcon } from '@assets/icons';
import Icon from '@components/common/Icon';
import ProfileImage from '@components/common/profileImage';
import { ContactItem } from '@type/contacts.type';

interface ContactRowProps {
  item: ContactItem;
  selected?: boolean;
  onClick?: () => void;
}

export default function ContactRow({ item, selected, onClick }: ContactRowProps) {
  const { name, image } = item;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center cursor-pointer justify-between border-b border-gray-sub pt-4 pb-3 px-4 ${selected ? 'bg-gray-sub' : ''}`}
    >
      <div className="flex gap-3 items-center">
        <div className="size-10">
          <ProfileImage size="s" alt={`${name}의 프로필 이미지`} src={image} />
        </div>
        {name}
      </div>
      {selected && (
        <div className="bg-primary rounded-full size-7.5 flex items-center justify-center">
          <Icon icon={CheckIcon} size="m" iconColor="white" />
        </div>
      )}
    </button>
  );
}
