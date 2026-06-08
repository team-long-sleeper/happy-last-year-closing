export const contactsKeys = {
  base: [{ scope: 'contacts' }] as const,
  withGroupId: (groupId: string) => [contactsKeys.base[0].scope, groupId] as const,
};

export type ContactGroupKeyType = ReturnType<typeof contactsKeys.withGroupId>;
