import config from 'config'

export const getApiUrlOption = (indent: string) =>
  config.IS_SELF_HOSTED ? `\n${indent}apiUrl: "${config.API_URL}",` : ''
