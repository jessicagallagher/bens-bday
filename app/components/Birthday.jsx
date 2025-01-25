'use client'
import Card from './ui/Card'

export default function Birthday() {
  return (
    <div className='min-h-screen flex items-center justify-center p-4 cursor-pointer'>
        <Card className='mx-auto overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl border-2 border-black' />
    </div>
  );
}
