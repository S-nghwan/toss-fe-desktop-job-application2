import Axios, { Axios as CAxios } from 'axios';

let _client: CAxios | null = null;
export function httpClient() {
  if (_client == null) {
    _client = Axios.create({ baseURL: window.location.origin });
  }
  return _client;
}
