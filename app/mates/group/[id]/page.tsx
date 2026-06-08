'use client';

import useGetContactGroupQuery from '@/query/contacts/useGetContactGroup.query';
import { ArrowBackIcon } from '@assets/icons';
import Icon from '@components/common/Icon';
import DotsLoader from '@components/common/loading/DotsLoader';
import ProfileImage from '@components/common/profileImage';
import Contact from '@components/mates/Contact';
import { useRouter } from 'next/navigation';

export default function MateGroupPage() {
  const { data: contactGroupData, isLoading } = useGetContactGroupQuery();
  const { back } = useRouter();

  if (isLoading)
    return (
      <div className="absolute top-1/2 translate-x-1/2 right-1/2 justify-center items-center">
        <DotsLoader />
      </div>
    );
  else if (contactGroupData)
    return (
      <div>
        <div className="flex gap-4 items-center px-4 cursor-pointer" onClick={back}>
          <Icon icon={ArrowBackIcon} />
          {contactGroupData?.name}
        </div>
        <div className="flex flex-col items-center">
          <div className="py-6">
            <ProfileImage size="l" src={contactGroupData.image} alt="그룹 이미지" />
          </div>
          {contactGroupData.members.map((contact) => (
            <Contact item={contact} key={contact.id} />
          ))}
        </div>
      </div>
    );
}
