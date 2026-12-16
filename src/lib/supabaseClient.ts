import { createBrowserClient } from '@supabase/ssr'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error("Missing Supabase environment variables!")
}

// ต้องใช้ createBrowserClient (ไม่ใช่ createClient ธรรมดา) เพราะ session ต้องถูกเก็บเป็น
// คุกกี้ชื่อ "sb-...-auth-token" ด้วย ไม่ใช่แค่ใน localStorage มิฉะนั้น middleware.ts
// (ซึ่งเช็คสถานะล็อกอินจากคุกกี้ฝั่ง server) จะมองไม่เห็น session เลยและเด้งกลับหน้า
// login วนลูปแม้ล็อกอินสำเร็จแล้ว
export const supabase = createBrowserClient(supabaseUrl, supabaseAnonKey)