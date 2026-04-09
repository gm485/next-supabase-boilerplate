'use client'


import { Button } from '@/components/ui/button'
import { SupabaseClient } from '@supabase/supabase-js';
import { Key } from 'lucide-react'
import Link from 'next/link'
import React from 'react'
import { FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

const supabase = new SupabaseClient(
            process.env.NEXT_PUBLIC_SUPABASE_URL!,
            process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
        );
export default function AuthPage() {

   const handleLoginWithOAuth = async (provider: string) => {
    await supabase.auth.signInWithOAuth({
        provider: provider as any,
        options: {
            redirectTo: `${window.location.origin}/auth/callback`
        }
   }) 
} 


    return (
        <div className="flex items-center justify-center w-full h-screen">
            <div className="w-96 rounded-md border p-5 relative bg-slate-900" >
                <div className="flex items-center gap-2 mb-5">
                    <Key />
                    <h1 className='text-2xl font-bold'>Next + Supabase</h1>
                </div>

                <p className="text-sm text-gray-300">Register/SignIn Today  👇</p>
            
                <div className="flex flex-col gap-1">
                    <Button 
                        className="flex items-center w-full mt-5 gap-2" 
                        variant="outline"
                        onClick={() => handleLoginWithOAuth('github')}
                        >
                        <FaGithub />Github</Button>
                    <Button className="flex items-center w-full mt-5 gap-2" variant="outline"><FcGoogle /> Google</Button>
                </div>

            <div className="glowBox -z-10"></div>
            </div>


        </div>
    )
}