import { bffClient } from '@/lib/axios/instances';
import { ContactSection } from '@type/mates.types';

class ContactService {
  async getContacts(): Promise<ContactSection[]> {
    const response = await bffClient.get<ContactSection[]>('/contacts');
    return response.data;
  }
}

const contactService = new ContactService();

export default contactService;
