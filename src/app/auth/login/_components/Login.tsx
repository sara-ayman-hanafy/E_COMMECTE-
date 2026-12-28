'use client'
import React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { signIn } from 'next-auth/react'
import { loginScheme } from '@/scheme/login.scheme'
import type { loginSchemeForm } from '@/scheme/login.scheme'

export default function Login() {

  const form = useForm<loginSchemeForm>({
    resolver: zodResolver(loginScheme),
    defaultValues: {
      email: '',
      password: ''
    }
  })

  async function onSubmit(data: loginSchemeForm) {
    const res = await signIn('credentials', {
      email: data.email,
      password: data.password,
      redirect: false,
      callbackUrl: '/'
    })

    if (res?.ok) {
      window.location.href = res.url || '/'
    } else {
      console.log('Signin error:', res?.error)
      alert(res?.error || 'Login failed')
    }
  }

  return (
    <>
      <h2>Login now</h2>
      <Form {...form}>
        <form className='w-2/3 mx-auto' onSubmit={form.handleSubmit(onSubmit)}>

          <FormField
            name="email"
            control={form.control}
            render={({ field }) => (
              <FormItem className='my-5'>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input type='email' {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            name="password"
            control={form.control}
            render={({ field }) => (
              <FormItem className='my-5'>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <Input type='password' {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <button className='bg-main text-white my-5 block ml-auto p-2 rounded cursor-pointer'>Login</button>
        </form>
      </Form>
    </>
  )
}

