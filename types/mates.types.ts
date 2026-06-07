import { ComponentType, SVGProps } from 'react';
import z from 'zod';
export interface Mate {
  id: string;
  name: string;
  profileImage: string;
  social?: Social[] | null;
}

const ContactItem = z.object({
  type: z.literal('contact'),
  id: z.string(),
  name: z.string(),
  profileImage: z.string(),
  social: z.enum(['KAKAO', 'GOOGLE', 'NAVER']).nullable(),
});

const GroupItem = z.object({
  type: z.literal('group'),
  id: z.string(),
  name: z.string(),
  profileImage: z.string(), // ContactGroup.image 은 required
  membersCount: z.number(),
});

export const ContactListItem = z.discriminatedUnion('type', [ContactItem, GroupItem]);
export type ContactListItem = z.infer<typeof ContactListItem>;

const ContactSection = z.object({
  key: z.string(), // 초성 (ㄱ~ㅎ) 또는 '#'
  items: z.array(ContactListItem),
});

export type ContactSection = z.infer<typeof ContactSection>;

export type Social = 'KAKAO' | 'GOOGLE' | 'NAVER';

// todo 위치 바꾸기
export type IconComponentType = ComponentType<SVGProps<SVGSVGElement>>;
