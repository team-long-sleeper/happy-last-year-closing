import friendsService from '@/app/api/friends/client';
import { DeleteContactsBody } from './../../types/contacts.type';
import contactService from '@/app/api/contacts/client';
import { useMutation, UseMutationOptions } from '@tanstack/react-query';
import { CreateGroupBody, PostGroupResponse, UpdateGroupParam } from '@type/contacts.type';
import { AxiosError } from 'axios';

export function useCreateContactGroupMutation(
  options?: Omit<UseMutationOptions<PostGroupResponse, AxiosError, CreateGroupBody>, 'mutationFn'>,
) {
  return useMutation<PostGroupResponse, AxiosError, CreateGroupBody>({
    mutationFn: (createGroupBody: CreateGroupBody) => contactService.createGroup(createGroupBody),
    ...options,
  });
}

export function useUpdateContactGroupMutation(
  options?: Omit<UseMutationOptions<void, AxiosError, UpdateGroupParam>, 'mutationFn'>,
) {
  return useMutation<void, AxiosError, UpdateGroupParam>({
    mutationFn: ({ id, updateGroupBody }: UpdateGroupParam) =>
      contactService.updateGroup({ id, updateGroupBody }),
    ...options,
  });
}

export function useDeleteContactGroupMutation() {
  return useMutation({
    mutationFn: (id: string) => contactService.deleteGroup(id),
  });
}

export function useDeleteContactMutation(
  options?: Omit<UseMutationOptions<void, AxiosError, DeleteContactsBody>, 'mutationFn'>,
) {
  return useMutation<void, AxiosError, DeleteContactsBody>({
    mutationFn: ({ contactsId }: DeleteContactsBody) =>
      friendsService.deleteContacts({ contactsId }),
    ...options,
  });
}
