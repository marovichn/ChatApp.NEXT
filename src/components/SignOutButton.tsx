'use client'

import { Loader2, LogOut } from 'lucide-react'
import { signOut } from 'next-auth/react'
import { ButtonHTMLAttributes, FC, useState } from 'react'
import { toast } from 'react-hot-toast'
import Button from './ui/Button'
import { cn } from '@/lib/utils'
import { twMerge } from 'tailwind-merge'

interface SignOutButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {}

const SignOutButton: FC<SignOutButtonProps> = ({ ...props }) => {
  const [isSigningOut, setIsSigningOut] = useState<boolean>(false)
  return (
    <Button
      {...props}
      className={twMerge(props.className, "hover:bg-lime-100 transition")}
      variant='ghost'
      onClick={async () => {
        setIsSigningOut(true)
        try {
          await signOut()
        } catch (error) {
          toast.error('There was a problem signing out')
        } finally {
          setIsSigningOut(false)
        }
      }}>
       <span className=''>Sign Out</span> 
      {isSigningOut ? (
        <Loader2 className='ml-5 animate-spin h-4 w-4' />
      ) : (
        <LogOut className='ml-5 w-4 h-4' />
      )}
    </Button>
  )
}

export default SignOutButton
