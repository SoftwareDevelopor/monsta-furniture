import React from 'react'

export default function Loading() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
      <div className="flex flex-col items-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-primary"></div>
        <h2 className="text-xl font-semibold mt-4 text-gray-700">Loading...</h2>
        <p className="text-sm text-gray-500 mt-2">Please wait while we fetch the data</p>
      </div>
    </div>
  )
}
