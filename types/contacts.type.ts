import z from 'zod';

export const Social = z.enum(['KAKAO', 'GOOGLE', 'NAVER']);
export type Social = z.infer<typeof Social>;

// 기본형: type 이 없는 순수 Mate
export const Contact = z.object({
  id: z.string(),
  name: z.string(),
  image: z.string(),
  social: Social.nullable(),
});
export type Contact = z.infer<typeof Contact>;

// discriminatedUnion 에 들어가는 멤버에만 type 을 추가
export const ContactItem = Contact.extend({
  type: z.literal('contact'),
});
export type ContactItem = z.infer<typeof ContactItem>;

export const Group = Contact.omit({ social: true }).extend({
  members: ContactItem.array(),
});

export type Group = z.infer<typeof Group>;

export const GroupItem = Group.extend({
  type: z.literal('group'),
  membersCount: z.number(),
});
export type GroupItem = z.infer<typeof GroupItem>;

export const ContactListItem = z.discriminatedUnion('type', [ContactItem, GroupItem]);
export type ContactListItem = z.infer<typeof ContactListItem>;

const ContactSection = z.object({
  key: z.string(), // 초성 (ㄱ~ㅎ) 또는 '#'
  items: z.array(ContactListItem),
});

export type ContactSection = z.infer<typeof ContactSection>;

export const CreateGroupBody = z.object({
  name: z.string(),
  image: z.string(),
  membersId: z.string().array(),
});

export type CreateGroupBody = z.infer<typeof CreateGroupBody>;

export const UpdateGroupBody = CreateGroupBody.partial();
export type UpdateGroupBody = z.infer<typeof UpdateGroupBody>;

export const PostGroupResponse = z.object({
  existed: z.boolean(),
  group: Group,
});

export type PostGroupResponse = z.infer<typeof PostGroupResponse>;

export interface UpdateGroupParam {
  updateGroupBody: UpdateGroupBody;
  id: string;
}

export interface DeleteContactsBody {
  contactsId: string[];
}
