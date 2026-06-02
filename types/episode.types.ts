import z from 'zod';
import { Tag } from './tag.type';

/* eslint-disable @typescript-eslint/no-explicit-any */
export interface ImageMetaData {
  date: any;
  gps: {
    lat: any;
    lng: any;
  } | null;
  raw: any;
}

export interface UploadedImage {
  url: string;
  name: string;
  file: File;
  order: number;
}

export interface EpisodeImages {
  id?: number;
  order: number;
  url: string;
  name?: string;
  file?: File;
}

export const EpisodePictureSchema = z.object({
  id: z.number(),
  order: z.number(),
  url: z.string(),
});

export interface CreateEpisodeRes {
  id: number;
}

const PlaceSchema = z.object({
  providerId: z.string(),
  name: z.string(),
  address: z.string(),
  /** 경도, 카카오맵에서는 y값 */
  lat: z.number(),
  /** 위도, 카카오맵에서는 x값 */
  lng: z.number(),
  url: z.string(),
});

const MateSchema = z.object({
  id: z.string(),
  name: z.string(),
  profileImage: z.string(),
});

export const newPicturesReqSchema = z.object({
  type: z.literal('new'),
  key: z.string(),
  iv: z.string(),
  order: z.number(),
});

export const originalPicturesReqSchema = z.object({
  type: z.literal('exists'),
  id: z.number(),
  order: z.number(),
});

export type OriginalPictureType = z.infer<typeof originalPicturesReqSchema>;

export const updatePictureReq = z
  .array(z.discriminatedUnion('type', [newPicturesReqSchema, originalPicturesReqSchema]))
  .max(5);

export const EpisodeCreateReqSchema = z.object({
  title: z.string().min(1),
  memo: z.string().max(150),
  date: z.iso.datetime(),
  matesId: z.array(z.string()).default([]),
  place: PlaceSchema,
  pictures: z.array(newPicturesReqSchema).max(5),
  // optional 로 하는거랑 default[] 로 하는거랑 무슨차이?
  // 일단 undefined 에러나는거 싫어서 default 처리하긴함
  tags: z.array(z.string()).default([]),
});

export const EpisodeUpdateReqSchema = EpisodeCreateReqSchema.extend({
  deletedPictureId: z.array(z.number()).optional(),
  pictures: updatePictureReq,
});

export type CreateEpisodeInput = {
  newImages: { file: File; order: number }[];
  body: Omit<EpisodeReqBody, 'pictures'>;
};

export type UpdateEpisodeInput = {
  id: string;
  newImages: { file: File; order: number }[];
  originalImages: { type: 'exists'; id: number; order: number }[];
  body: Omit<EpisodeReqBody, 'pictures'>;
};

export const EpisodeResSchema = z.object({
  id: z.string(),
  title: z.string().min(1),
  memo: z.string().max(150),
  date: z.string().min(1),
  mates: z.array(MateSchema.omit({ profileImage: true })).default([]),
  tags: z.array(Tag),
  place: PlaceSchema.pick({ name: true }),
  pictures: z.array(EpisodePictureSchema),
  coverUrl: z.url(),
});

export const EpisodeItemSchema = EpisodeResSchema.extend({
  mates: z.array(MateSchema).default([]),
  place: PlaceSchema,
  pictures: z.array(EpisodePictureSchema),
  coverPictureId: z.number(),
}).omit({ coverUrl: true });

export const EpisodeListResSchema = z.object({
  episodes: z.array(EpisodeResSchema),
  nextCursor: z.number().nullable(),
});

export const CheckTodayResSchema = z.object({
  hasTodayEpisode: z.boolean(),
});

export const DeleteEpisodeSchema = z.object({
  id: z.number(),
});

export const EpisodeUpdateRequestSchema = z.object({
  id: z.string(),
  episodeBody: EpisodeUpdateReqSchema,
});

export const EpisodeUpdateResponseSchema = z.object({
  id: z.number(),
});

export type EpisodeReqBody = z.infer<typeof EpisodeCreateReqSchema>;
export type PlaceBody = z.infer<typeof PlaceSchema>;

export type EpisodeUpdateReqBody = z.infer<typeof EpisodeUpdateReqSchema>;
export type EpisodeUpdateReq = z.infer<typeof EpisodeUpdateRequestSchema>;
export type EpisodeUpdateRes = z.infer<typeof EpisodeUpdateResponseSchema>;

export type EpisodeListRes = z.infer<typeof EpisodeListResSchema>;
export type EpisodeType = z.infer<typeof EpisodeResSchema>;
export type EpisodeItemRes = z.infer<typeof EpisodeItemSchema>;

export type CheckTodayRes = z.infer<typeof CheckTodayResSchema>;
export type EpisodePictureType = z.infer<typeof EpisodePictureSchema>;

export type DeleteEpisodeReq = z.infer<typeof DeleteEpisodeSchema>;

export type PictureUpdateReq = z.infer<typeof updatePictureReq>;
export type PictureCreateReq = z.infer<typeof newPicturesReqSchema>;
