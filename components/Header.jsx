import React from 'react'
import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/nextjs';
import Link from "next/link";
import Image from "next/image";
import { Button } from './ui/button';
import { LayoutDashboard, PenBox } from 'lucide-react';
import {checkUser} from "@/lib/checkUser"
const Header = async() => {
  
    await checkUser();
  

  return (
    <div className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b flex  justify-end">

        <nav className="container mx-auto px-2 py-4 flex items-center justify-between">
            <Link href='/'>
            <Image  src={"/logo.png"} alt=" JPFin Logo" width={100} height={60}
            className= "object-contain"/>
            </Link>
        

        
            <SignedIn>
             <div className="flex items-center space-x-4 mt-6">

                <Link href={"/dashboard"}>
                <Button variant="outline" className="flex items-center gap-2">
                <LayoutDashboard size={18}/>
                <span >Dashboard</span>
                </Button>
                </Link>

                <Link href={"/transaction/create"}>
                <Button variant="outline" className="flex items-center gap-2">
                    <PenBox size={18}/>
                    <span >Add Transaction</span>
                </Button>
                </Link>
                <UserButton appearance={{
                  elements:{
                    avatarBox:"w-10 h-10"
                  }
                }} />
                </div>
            </SignedIn>


            <SignedOut>
                <SignInButton forceRedirectUrl="/dashboard">
                   <Button variant="outline">Login</Button>
                </SignInButton>
            </SignedOut>
            
        </nav>
    </div>
  );
};

export default Header;

