import React from 'react'

const Card = ({title,desc}) => {
  return (
    <div className='border-2 border-black p-4 flex flex-col w-48'>
        <div className="title text-3xl text-black">
            {title}
        </div>
        <div className="desc text-lg text-blue-700 pt-5">{desc}</div>
    </div>
  )
}

export default Card