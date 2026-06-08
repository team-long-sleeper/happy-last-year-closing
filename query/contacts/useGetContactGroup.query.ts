import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { Group } from '@type/contacts.type';
import { useParams } from 'next/navigation';
import { contactsKeys } from '../key/contact';
import contactService from '@/app/api/contacts/client';

const useGetContactGroupQuery = (): UseQueryResult<Group> => {
  const { id } = useParams();
  const groupId = id as string;

  return useQuery<Group>({
    queryKey: contactsKeys.withGroupId(groupId),
    queryFn: () => contactService.getSingleGroup(groupId),
    enabled: !!groupId,
  });
};

export default useGetContactGroupQuery;
