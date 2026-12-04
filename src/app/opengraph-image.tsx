import { ImageResponse } from 'next/og'
import { profile } from '@/config/profile'

export const alt = profile.name + ' · ' + profile.title
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function SocialImage() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 80, background: '#0b0b0d', color: '#f2f2ed', border: '12px solid #183f31' }}>
      <div style={{ color: '#86efad', fontSize: 27 }}>{profile.title}</div>
      <div style={{ fontSize: 124, letterSpacing: -7, fontWeight: 700 }}>{profile.name}</div>
      <div style={{ fontSize: 32, color: '#bccac0' }}>Product Engineering · System Architecture · Applied AI</div>
    </div>, size,
  )
}
