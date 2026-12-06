/** GET /api/config: server settings the UI depends on. */
declare namespace AppConfig {
  interface Config {
    /** True on the public demo: the server rejects every add, edit and delete. */
    readOnly: boolean
  }
}
