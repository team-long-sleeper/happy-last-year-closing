'use client';

import { useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import ContactList from './ContactList';
import Button from '@components/common/buttons/Button';
import contactService from '@/app/api/contacts/client';
import friendsService from '@/app/api/friends/client';
import Icon from '@components/common/Icon';
import { DeleteIcon, SearchIcon } from '@assets/icons';
import useContactDataStore from '@/stores/contactDataStore';
import ModalLayer from '@components/common/modal';
import CreateGroupModal from './CreateGroupModal';
import { contactsKeys } from '@/query/key/contact';
import ConfirmDeleteContactModal from './ConfirmDeleteContactModal';

export default function ContactSearchList() {
  const [query, setQuery] = useState('');
  const [openCreateGroupModal, setOpenCreateGroupModal] = useState<boolean>(false);
  const [openDeleteConfirmModal, setOpenDeleteConfirmModal] = useState<boolean>(false);
  const { selectedContacts } = useContactDataStore();
  const queryClient = useQueryClient();

  // contacts 를 TanStack Query 로 관리해야 친구 추가 후 invalidate 로 재fetch 가 된다.
  const { data: contacts = [], isLoading } = useQuery({
    queryKey: contactsKeys.base,
    queryFn: () => contactService.getContacts(),
  });

  // query 나 contacts 가 바뀔 때만 필터를 재계산한다.
  const filtered = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    if (!keyword) return contacts;

    return (
      contacts
        .map((section) => ({
          ...section,
          items: section.items.filter((contact) => contact.name.toLowerCase().includes(keyword)),
        }))
        // 매칭되는 연락처가 남은 섹션만 보여줘 빈 초성 헤더가 뜨지 않게 한다.
        .filter((section) => section.items.length > 0)
    );
  }, [contacts, query]);

  const { mutate: addFriend, isPending } = useMutation({
    mutationFn: () => friendsService.postNewFriend({ name: query.trim() }),
    onSuccess: () => {
      // ['mates'] 쿼리를 무효화해 목록을 새로 불러온다.
      queryClient.invalidateQueries({ queryKey: ['mates'] });
      setQuery('');
    },
  });

  const onClickCreateGroup = () => {
    setOpenCreateGroupModal(true);
  };

  const onClickDeleteButton = () => {
    setOpenDeleteConfirmModal(true);
  };

  return (
    <div className="relative box-border pb-40">
      <ModalLayer open={openCreateGroupModal} onClose={() => setOpenCreateGroupModal(false)}>
        <CreateGroupModal closeModal={() => setOpenCreateGroupModal(false)} />
      </ModalLayer>
      <ModalLayer open={openDeleteConfirmModal} onClose={() => setOpenDeleteConfirmModal(false)}>
        <ConfirmDeleteContactModal closeModal={() => setOpenDeleteConfirmModal(false)} />
      </ModalLayer>
      <div className="px-7.5 fixed bottom-7.5 w-full z-30 flex flex-col">
        <div className="flex items-center gap-2 border-primary border-2 bg-white py-3 px-4">
          <Icon icon={SearchIcon} />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="이름으로 검색"
            className=" w-full  outline-none"
            autoFocus={contacts.length === 0}
          />
        </div>
        {/* 언마운트하지 않고 max-height/opacity/margin 을 토글해 펼침·접힘을 애니메이션한다. */}
        <div
          className={`overflow-hidden transition-all duration-500 ease-out ${
            selectedContacts.size > 0 ? 'mt-2 max-h-12 opacity-100' : 'mt-0 max-h-0 opacity-0'
          }`}
        >
          <div className="flex w-full justify-between">
            <div
              onClick={onClickDeleteButton}
              className="size-12 cursor-pointer bg-primary flex justify-center items-center"
            >
              <Icon icon={DeleteIcon} iconColor="white" size="m" />
            </div>
            <div
              onClick={onClickCreateGroup}
              className="bg-primary cursor-pointer text-white px-6 justify-center items-center flex"
            >
              {selectedContacts.size}명 그룹 만들기
            </div>
          </div>
        </div>
      </div>

      {isLoading ? (
        <p className="px-4 py-8 text-center text-gray-400">불러오는 중...</p>
      ) : contacts.length === 0 ? (
        <div className="px-4">
          <p className="px-4 py-8 text-center text-gray-400">아직 연락처에 추가된 친구가 없어요.</p>

          <Button
            onClickFunc={() => addFriend()}
            isLoading={isPending}
            isDisabled={isPending || !query.trim()}
          >
            {query.trim()
              ? `'${query.trim()}' 을 친구 목록에 추가하기`
              : `↓ 연락처에 추가할 친구 이름 작성하기`}
          </Button>
        </div>
      ) : filtered.length === 0 ? (
        <div className="px-4">
          <p className="px-4 py-8 text-center text-gray-400">검색 결과가 없어요.</p>
          {query.trim() && (
            <Button onClickFunc={() => addFriend()} isLoading={isPending} isDisabled={isPending}>
              &lsquo;{query.trim()}&rsquo;을 친구 목록에 추가하기
            </Button>
          )}
        </div>
      ) : (
        <ContactList item={filtered} />
      )}
    </div>
  );
}
