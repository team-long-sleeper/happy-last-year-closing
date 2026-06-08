import { bffClient } from '@/lib/axios/instances';
import {
  ContactSection,
  CreateGroupBody,
  Group,
  PostGroupResponse,
  UpdateGroupParam,
} from '@type/contacts.type';

class ContactService {
  async getContacts(): Promise<ContactSection[]> {
    return await bffClient
      .get<ContactSection[]>('/contacts')
      .then((response) => response.data)
      .catch((error) => {
        throw error;
      });
  }

  async getSingleGroup(id: string): Promise<Group> {
    return await bffClient
      .get(`/contacts/group/${id}`)
      .then((response) => response.data)
      .catch((error) => {
        throw error;
      });
  }

  async createGroup(createGroupBody: CreateGroupBody): Promise<PostGroupResponse> {
    return await bffClient
      .post('/contacts/group', { ...createGroupBody })
      .then((response) => response.data)
      .catch((error) => {
        throw error;
      });
  }

  async updateGroup({ id, updateGroupBody }: UpdateGroupParam) {
    return await bffClient
      .patch(`/contacts/group/${id}`, { ...updateGroupBody })
      .then((response) => response.data)
      .catch((error) => {
        throw error;
      });
  }

  async deleteGroup(id: string) {
    return await bffClient
      .delete(`/contacts/group/${id}`)
      .then((response) => response.data)
      .catch((error) => {
        throw error;
      });
  }
}

const contactService = new ContactService();

export default contactService;
