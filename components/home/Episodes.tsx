import { isSameDay } from 'date-fns';
import AddTodayEpisode from './AddTodayEpisode';
import EpisodeList from './EpisodeList';
import DotsLoader from '@components/common/loading/DotsLoader';
import Link from 'next/link';
import QuickButton from '@components/common/buttons/QuickButton';
import { useEffect, useState } from 'react';
import useGetEpisodeListQuery from '@/query/episodes/useGetEpisodeList.query';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';

export default function Episodes() {
  const [scrollY, setScrollY] = useState<number>(0);

  const {
    data: listData,
    status: listStatus,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useGetEpisodeListQuery();

  const episodes = listData?.pages.flatMap((page) => page.episodes) ?? [];

  useEffect(() => {
    if (listStatus !== 'success' || !listData) return;

    const savedScrollY = sessionStorage.getItem('episodeListScrollY');
    if (savedScrollY) {
      sessionStorage.removeItem('episodeListScrollY');
      requestAnimationFrame(() => {
        window.scrollTo(0, Number(savedScrollY));
      });
    }
  }, [listStatus, listData]);

  const handleDocumentScroll = () => {
    setScrollY(window.scrollY);
  };

  useEffect(() => {
    if (typeof window === undefined) return;

    document.addEventListener('scroll', handleDocumentScroll);

    return () => {
      document.removeEventListener('scroll', handleDocumentScroll);
    };
  }, []);

  const sentinelRef = useIntersectionObserver(
    () => fetchNextPage(),
    hasNextPage && !isFetchingNextPage,
  );

  return (
    <>
      {listStatus === 'success' && listData ? (
        <div className="pb-30 w-fit mx-auto ">
          {episodes.length === 0 || !isSameDay(episodes[0].date, new Date()) ? (
            <AddTodayEpisode />
          ) : null}
          <EpisodeList episodes={episodes} />
          <div ref={sentinelRef} style={{ height: 1 }} />
        </div>
      ) : (
        <div className="flex items-center justify-center w-full absolute bottom-1/2">
          <DotsLoader />
        </div>
      )}
      <div
        className="fixed bottom-4 right-4 transition-all duration-500 ease-in-out w-fit h-fit"
        style={{
          transform: scrollY > 40 ? 'translateY(0%)' : 'translateY(120%)',
        }}
      >
        <Link href={'/episode/write'}>
          <QuickButton />
        </Link>
      </div>
    </>
  );
}
