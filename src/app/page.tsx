import dynamic from 'next/dynamic'

// ssr: false 避免 localStorage 讀取造成 hydration flash
const HomeClient = dynamic(() => import('./HomeClient'), { ssr: false })

export default function Page() {
  return <HomeClient />
}
