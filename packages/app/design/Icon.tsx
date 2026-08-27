import React, { useState, useEffect } from 'react'

const Icon = () => {
  const [data, setData] = useState() // Ensure state is initialized as null

  useEffect(() => {
    const localData = JSON.parse(localStorage.getItem('profile') || '{}') // Handle missing localStorage
    setData(localData?.user || {}) // Set user data
  }, [])

  const firstLetter = data?.email?.charAt(0)?.toUpperCase() || '👨🏻‍🦰'

  return (
    <div className="flex h-[40px] w-[40px] items-center justify-center rounded-full bg-black text-center text-[1.5rem] text-white">
      {firstLetter}
    </div>
  )
}

export default Icon
