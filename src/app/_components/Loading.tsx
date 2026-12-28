'use client'
import React from 'react'
import { Puff } from 'react-loader-spinner'

export default function Loading() {
  return (
    <div className="flex h-[90vh] justify-center items-center">
      <Puff
        visible={true}
        height="100"
        width="100"
        color="#4fa94d"
        ariaLabel="puff-loading"
        wrapperClass="puff-wrapper"
      />
    </div>
  )
}
