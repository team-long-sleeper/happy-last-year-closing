import { useDeleteContactMutation } from '@/query/contacts/useContact.mutation';
import { contactsKeys } from '@/query/key/contact';
import useContactDataStore from '@/stores/contactDataStore';
import { toast } from '@/toast';
import Button from '@components/common/buttons/Button';
import { Modal } from '@components/common/modal/template';
import { useQueryClient } from '@tanstack/react-query';
import { ModalDefaultProps } from '@type/modal.types';

export default function ConfirmDeleteContactModal({ closeModal }: ModalDefaultProps) {
  const { selectedContacts, resetData } = useContactDataStore();
  const { mutateAsync: deleteContacts } = useDeleteContactMutation({
    onSuccess: () => {
      resetData();
      toast('연락처를 삭제했습니다!', 'SUCCESS');
      queryClient.invalidateQueries({ queryKey: contactsKeys.base });
      closeModal();
    },
  });
  const queryClient = useQueryClient();

  const names = Array.from(selectedContacts.values())
    .map((contact) => contact.name)
    .join(', ');

  const onDeleteContacts = async () => {
    const contactsId = Array.from(selectedContacts.keys());
    await deleteContacts({ contactsId });
  };

  return (
    <Modal>
      <Modal.Title>연락처 삭제하기</Modal.Title>
      <Modal.Content>
        <div className="px-4">{names}의 연락처를 삭제하시나요?</div>
      </Modal.Content>
      <Modal.Button>
        <div className="flex">
          <Button buttonType="TETIARY" onClickFunc={closeModal}>
            취소
          </Button>
          <Button onClickFunc={onDeleteContacts}>삭제하기</Button>
        </div>
      </Modal.Button>
    </Modal>
  );
}
