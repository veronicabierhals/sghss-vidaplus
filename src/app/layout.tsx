import '../globals.css'

export default function RootLayout ({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html lang='pt-BR'>
      <body className='min-h-screen w-full bg-gray-100 font-sans'>
        {children}
      </body>
    </html>
  )
}
