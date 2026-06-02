import { InfiniteData, useInfiniteQuery, UseInfiniteQueryResult } from '@tanstack/react-query';
import { EpisodeListRes } from '@type/episode.types';
import { episodesKeys } from '../key/episodes';
import { getEpisodeListQueryFn } from '.';
import { useSession } from 'next-auth/react';

const useGetEpisodeListQuery = (): UseInfiniteQueryResult<InfiniteData<EpisodeListRes>> => {
  const { data: session } = useSession();
  return useInfiniteQuery({
    queryKey: episodesKeys.base,
    queryFn: ({ pageParam }) => getEpisodeListQueryFn(pageParam),
    initialPageParam: undefined as number | undefined, // 첫 호출은 cursor 없이
    getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
    enabled: !session?.user.needServiceLogin,
  });
};

export default useGetEpisodeListQuery;
