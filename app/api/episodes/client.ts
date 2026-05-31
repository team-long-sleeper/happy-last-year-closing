import { bffClient } from '@/lib/axios/instances';
import {
  CreateEpisodeRes,
  EpisodeItemRes,
  EpisodeListRes,
  EpisodeReqBody,
  EpisodeUpdateReq,
} from '@/types/episode.types';

class EpisodeService {
  async createEpisode(episodeBody: EpisodeReqBody): Promise<CreateEpisodeRes> {
    return await bffClient
      .post('/episodes', { ...episodeBody })
      .then((response) => response.data)
      .catch((error) => {});
  }

  async getEpisodesList(cursor?: number): Promise<EpisodeListRes> {
    return await bffClient
      .get('/episodes', { params: { cursor } })
      .then((response) => response.data)
      .catch((error) => {
        console.log(error);
      });
  }

  async getEpisode(id: string): Promise<EpisodeItemRes> {
    return await bffClient
      .get(`/episodes/${id}`)
      .then((response) => response.data)
      .catch((error) => console.log(error));
  }

  async deleteEpisode(id: string) {
    return await bffClient
      .delete(`/episodes/${id}`)
      .then((response) => response.data)
      .catch((error) => console.log(error));
  }

  async updateEpisode({ id, episodeBody }: EpisodeUpdateReq) {
    return await bffClient
      .patch(`/episodes/${id}`, { ...episodeBody })
      .then((response) => response.data)
      .catch((error) => console.log(error));
  }
}

const episodeService = new EpisodeService();

export default episodeService;
