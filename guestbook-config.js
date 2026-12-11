/**
 * 可选后端配置 —— 默认不需要动这个文件。
 *
 * 线上（GitHub Pages）默认使用 GitHub Issues 作为共享留言板：
 * 无需后端、无需密钥、无需新账号，留言保存在本仓库的 Issues 里。
 *
 * 只有当需要「访客无需 GitHub 账号也能直接留言」的无缝表单时，
 * 才填写下面两项，页面会自动切换为 Supabase 模式。
 * 安全提示：只填 anon public key，绝对不要填 service_role key。
 */
window.GUESTBOOK_CONFIG = {
  supabaseUrl: '',       // 例：https://abcdefgh.supabase.co
  supabaseAnonKey: '',   // 例：eyJ...（anon public key）
  localFallbackApi: 'http://localhost:3000/api/guestbook'
};

