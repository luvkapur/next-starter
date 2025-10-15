'use client';
import { Button } from '@luvktest/john-deere-design-system.actions.button'

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 text-gray-800">
      <h1 className="text-5xl font-bold">🚀 Next.js Starter</h1>
      <p className="mt-4 text-lg text-gray-600">Deployed in seconds.</p>
      <Button onClick={() => alert('clicked')}>click me</Button>
    </main>
  );
}

