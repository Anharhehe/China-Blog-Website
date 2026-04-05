'use client';
import "./globals.css";
import Header from "@/components/Header/Index";
import Footer from "@/components/Footer/Index";
import { useEffect } from 'react';
import useAuthStore from '@/store/authStore';
import SocialLinks from "@/components/SocialLinksButton/Index";



export default function RootLayout({ children }) {
  const initializeAuth = useAuthStore((state) => state.initializeAuth);

  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);
  return (
    <html lang="en">
      <body>
        <Header/>
        <main className="min-h-[90vh]">
        {children}
        </main>
        <Footer/>
      <SocialLinks/>
      </body>
    </html>
  );
}
