import React, { forwardRef } from 'react'

function Button({className,  label, ...props },ref) {
  return (
    <button className={`${className} p-4 md:p-2.5 lg:text-1xl text-md font-medium text-center cursor-pointer`} ref={ref} {...props}>
        {label}
    </button>
  )
}

export default forwardRef(Button)