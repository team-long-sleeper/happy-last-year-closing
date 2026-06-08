import { bffClient } from '@/lib/axios/instances';
import { Contact, DeleteContactsBody } from '@type/contacts.type';

interface PostFriendData {
  name: string;
}

class FriendsService {
  async getContacts(): Promise<Contact[]> {
    return await bffClient
      .get('/friends')
      .then((response) => {
        return response.data;
      })
      .catch((error) => {
        throw error;
      });
  }

  async postNewFriend(data: PostFriendData) {
    return await bffClient.post('/friends', data);
  }

  async deleteContacts({ contactsId }: DeleteContactsBody) {
    return await bffClient
      .delete('/friends', { data: { contactsId } })
      .then((response) => response.data)
      .catch((error) => {
        throw error;
      });
  }
}
const friendsService = new FriendsService();

export default friendsService;
