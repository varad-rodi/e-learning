import React from 'react'

const footer = ({theme,setTheme}) => {
  return (
    <div className={`shadow-lg 
flex items-center justify-around  h-50
${theme?"bg-black text-white":"bg-white text-black"}
`}>footer</div>
  )
}

export default footer