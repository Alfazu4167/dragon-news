'use client'

import { authClient } from '@/lib/auth-client';
import React from 'react';
import { FaGithub, FaGoogle } from 'react-icons/fa';

const RightSideBar = () => {

    const handleGoogleSignup = async () => {
        const data = await authClient.signIn.social({
            provider: "google",
        })
    }
    const handleGithubSignup = async () => {
        const data = await authClient.signIn.social({
            provider: "github",
        })
    }
    return (
        <div>
            <h2 className='font-bold mb-5'>Login With</h2>
            <div className='flex flex-col gap-3'>
                <button className='btn  border-2 border-blue-500 text-blue-500' onClick={handleGoogleSignup}><FaGoogle></FaGoogle> Login with Google</button>
                <button className='btn' onClick={handleGithubSignup}><FaGithub></FaGithub> Login with GitHub</button>
            </div>
        </div>
    );
};

export default RightSideBar;