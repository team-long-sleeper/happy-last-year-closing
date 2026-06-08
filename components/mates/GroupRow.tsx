import { ArrowBackIcon } from '@assets/icons';
import Icon from '@components/common/Icon';
import ProfileImage from '@components/common/profileImage';
import { GroupItem } from '@type/contacts.type';
import Link from 'next/link';

interface GroupRowProps {
  item: GroupItem;
  onClick?: () => void;
}

export default function GroupRow({ item, onClick }: GroupRowProps) {
  const { name, image, membersCount, id } = item;

  return (
    <Link href={`/mates/group/${id}`}>
      <button
        type="button"
        onClick={onClick}
        className="flex w-full items-center justify-between cursor-pointer border-b border-gray-sub pt-4 pb-3 px-4"
      >
        <div className="flex gap-3 items-center">
          <div className="size-10">
            <ProfileImage size="s" alt={`${name} 그룹 대표 이미지`} src={image} />
          </div>
          <div className="flex gap-2 items-center">
            <div>{name}</div>
            <div className="text-sm text-primary">{membersCount}명</div>
          </div>
        </div>
        <div className="rotate-180">
          <Icon size="s" icon={ArrowBackIcon} />
        </div>
      </button>
    </Link>
  );
}
