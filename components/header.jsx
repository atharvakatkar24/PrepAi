import { Show, SignInButton, SignUpButton, UserButton } from '@clerk/nextjs'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { Button } from './ui/button'
import { ChevronDown, FileText, GraduationCap, LayoutDashboard, PenBox, StarsIcon } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { checkUser } from '@/lib/checkUser'


const Header = async() => {
  await checkUser();
  return (
    <>
      <header className='fixed top-0 w-full border-b bg-background/80 backdrop-blur-md z-50 supports-backdrop-filter:bg-background/60'>
        <nav className='container mx-auto px-4 h-16 flex items-center justify-between'>
          <Link href="/" >
            <Image src="/logo.svg" width={200} height={60} loading="eager" alt="PrepAi logo" className='h-12 py-1 w-auto object-contain text-white' />
          </Link>

          <div className='flex items-center space-x-2 md:space-x-4'>
            <Show when="signed-in">
              <Link href="/dashboard">
                <Button>
                  <LayoutDashboard className='-4 w-4' />
                  <span className='hidden md:block'>Industry Insights</span>
                </Button>
              </Link>
            

            <DropdownMenu>
              <DropdownMenuTrigger className="inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors">
                <StarsIcon className="h-4 w-4" />
                <span className="hidden md:block">Growth Tools</span>
                <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>
                  <Link href={"/resume"} className='flex items-center gap-2'>
                    <FileText className='h-4 w-4' />
                    <span>Build Resume</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Link href={"/ai-cover-letter"} className='flex items-center gap-2'>
                    <PenBox className='h-4 w-4' />
                    <span>Cover Letter</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />

                <DropdownMenuItem>
                  <Link href={"/interview"} className='flex items-center gap-2'>
                    <GraduationCap className='h-4 w-4' />
                    <span>Interview Prep</span>
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            </Show>



            <Show when="signed-out">
              <div className="flex items-center gap-2">
                <SignInButton>
                  <Button variant="outline">Sign In</Button>
                </SignInButton>
              </div>
            </Show>

            <Show when="signed-in">
              <UserButton 
                appearance={{
                  elements:{
                    avatarBox: "w-10 h-10",
                    userButtonPopoverCard: "shadow-xl",
                    userPreviewMainIdentifier: "font-semibold",
                  }
                }}
                aftersignOutUrl="/"
              />
            </Show>

          </div>
        </nav>
      </header>
    </>
  )
}

export default Header