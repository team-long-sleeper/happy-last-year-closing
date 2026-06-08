import useContactDataStore from '@/stores/contactDataStore';
import { Modal } from '@components/common/modal/template';
import ProfileImage from '@components/common/profileImage';
import { ModalDefaultProps } from '@type/modal.types';
import Contact from './Contact';
import Button from '@components/common/buttons/Button';
import { ChangeEvent, useEffect, useState } from 'react';
import Icon from '@components/common/Icon';
import { DeleteIcon } from '@assets/icons';
import { useCreateContactGroupMutation } from '@/query/contacts/useContact.mutation';
import { useQueryClient } from '@tanstack/react-query';
import { contactsKeys } from '@/query/key/contact';
import { toast } from '@/toast';

export default function CreateGroupModal({ closeModal }: ModalDefaultProps) {
  const queryClient = useQueryClient();
  const [groupName, setGroupName] = useState<string>('');
  const { selectedContacts, cancelSelect, resetData } = useContactDataStore();
  const { mutateAsync: createGroup } = useCreateContactGroupMutation({
    onSuccess: (data) => {
      resetData();
      queryClient.invalidateQueries({ queryKey: contactsKeys.base });
      toast(`${data.group.name} 그룹이 생성됐습니다!`, 'SUCCESS');
      closeModal();
    },
  });

  const onTypingGroupName = (e: ChangeEvent<HTMLInputElement>) => {
    const { target } = e;
    setGroupName(target.value);
  };

  const onRemoveContact = (id: string) => {
    cancelSelect(id);
  };

  const onCreateGroup = async () => {
    await createGroup({
      image: 'https://pub-2fba745dc24f4026933568be7afda519.r2.dev/profileImages/profile_group.svg',
      membersId: Array.from(selectedContacts.keys()),
      name: groupName,
    });
  };

  useEffect(() => {
    if (selectedContacts.size === 0) closeModal();
  }, [selectedContacts]);

  return (
    <Modal>
      <Modal.Title onClose={closeModal}>그룹 만들기</Modal.Title>
      <Modal.Content>
        <div className="h-[calc(100dvh-186px)] flex flex-col items-center">
          <div className="flex flex-col items-center gap-10 pb-10">
            <ProfileImage
              alt="기본 그룹 이미지"
              size="l"
              src="https://pub-2fba745dc24f4026933568be7afda519.r2.dev/profileImages/profile_group.svg"
            />
            <div className="relative">
              <input
                onChange={onTypingGroupName}
                placeholder="그룹 이름"
                className="border-b border-primary text-center outline-none py-1 px-4"
                max={10}
                maxLength={10}
              />
              <span className="text-sm text-primary absolute right-0 bottom-0">
                {groupName.length}/10
              </span>
            </div>
          </div>

          {Array.from(selectedContacts.entries()).map(([, contact]) => (
            <div className="group relative hover:bg-gray-sub w-full" key={contact.id}>
              <Contact
                key={contact.id}
                item={contact}
                onClick={() => onRemoveContact(contact.id)}
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100">
                <Icon icon={DeleteIcon} />
              </div>
            </div>
          ))}
        </div>
      </Modal.Content>
      <Modal.Button twStyle="flex">
        <Button buttonType="TETIARY" onClickFunc={closeModal}>
          뒤로
        </Button>
        <Button
          onClickFunc={onCreateGroup}
          isDisabled={groupName.length === 0 || selectedContacts.size === 0}
        >
          그룹 만들기
        </Button>
      </Modal.Button>
    </Modal>
  );
}
