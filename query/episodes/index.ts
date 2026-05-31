import episodeService from '@/app/api/episodes/client';

export const getEpisodeListQueryFn = async (cursor?: number) =>
  await episodeService.getEpisodesList(cursor);
export const getEpisodeQueryFn = async (id: string) => await episodeService.getEpisode(id);
