import { ReactNode } from 'react'

export default function LoginLayout ({ children }: { children: ReactNode }) {
  return (
    <div className='flex items-center justify-center min-h-screen w-full'>
      <div className='w-full max-w-md'>{children}</div>
    </div>
  )
}
