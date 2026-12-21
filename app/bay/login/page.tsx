'use client';
import { useEffect, useState } from 'react';
import LoginOptions from './options';

// Login Page (/bay/login)
export default function LoginPage() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 10);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed inset-0 bg-[url(/bay.webp)] bg-cover bg-center">
      <div className="relative flex items-center justify-center h-full">
        <div
          style={{
            opacity: visible ? 1 : 0,
            transition: 'opacity 0.5s ease-in',
          }}
        >
          <div className="flex justify-center flex-col items-center my-4 rounded-lg bg-white p-2">
            <LoginOptions />
          </div>
        </div>
      </div>
    </div>
  );
}
