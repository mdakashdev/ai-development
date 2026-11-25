/** Thin wrapper around $fetch pointing at the Nest API. Auth to be added. */
export const useApi = () => {
  const { public: { apiBase } } = useRuntimeConfig();
  return <T>(path: string, opts: Parameters<typeof $fetch<T>>[1] = {}) => $fetch<T>(path, { baseURL: apiBase, ...opts });
};
