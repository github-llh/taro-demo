export default function basic() {

  const API_PREFIX = "/api"
  const API_BASE = "http://192.168.101.235:18080"

  const getBaseUrl = () => API_BASE + API_PREFIX

  return {
    getBaseUrl
  }
}
