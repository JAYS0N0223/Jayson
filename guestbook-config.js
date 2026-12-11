/*
 * 可选配置：留空即可，页面默认使用 GitHub Issues 作为共享留言板。
 * 若已创建 Supabase 的 guestbook 表，可填入项目 URL 与 anon public key。
 * 安全提示：只填 anon public key，不要填 service_role key。
 */
window.GUESTBOOK_CONFIG = {
  supabaseUrl: '',
  supabaseAnonKey: '',
  localFallbackApi: 'http://localhost:3000/api/guestbook'
};
