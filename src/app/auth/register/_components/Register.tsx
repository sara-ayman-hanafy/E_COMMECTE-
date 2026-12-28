'use client'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { registerScheme } from '@/scheme/register.scheme'
import type { RegisterSchemeForm } from '@/scheme/register.scheme'

export default function Register() {
  const form = useForm<RegisterSchemeForm>({
    resolver: zodResolver(registerScheme),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      rePassword: '',
      phone: ''
    }
  });

  async function onsubmit(data: RegisterSchemeForm) {
    try {
      const res = await fetch('https://ecommerce.routemisr.com/api/v1/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.message || 'Signup failed');
      }

      console.log('Signup success:', result);
      alert('Registered successfully! Now you can login.');
      // optionally: redirect to login page
      // window.location.href = '/auth/login';

    } catch (err: any) {
      console.error('Signup error:', err.message);
      alert('Signup failed: ' + err.message);
    }
  }

  return (
    <>
      <h2>Register now</h2>
      <Form {...form}>
        <form className='w-2/3 mx-auto' onSubmit={form.handleSubmit(onsubmit)}>
          <FormField
            name="name"
            control={form.control}
            render={({ field }) => (
              <FormItem className='my-5'>
                <FormLabel>Name</FormLabel>
                <FormControl>
                  <Input {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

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

          <FormField
            name="rePassword"
            control={form.control}
            render={({ field }) => (
              <FormItem className='my-5'>
                <FormLabel>Re-enter Password</FormLabel>
                <FormControl>
                  <Input type='password' {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            name="phone"
            control={form.control}
            render={({ field }) => (
              <FormItem className='my-5'>
                <FormLabel>Phone</FormLabel>
                <FormControl>
                  <Input type='tel' {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <button
            type="submit"
            className='bg-main text-white my-5 block ml-auto p-2 rounded cursor-pointer'
          >
            Register
          </button>
        </form>
      </Form>
    </>
  )
}



