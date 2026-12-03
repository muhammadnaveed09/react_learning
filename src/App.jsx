import Card from './componenets/Card.jsx'

import React from 'react'

const App = () => {
  return (
    <div className='parent'>
        <Card user='Usman' age={25} img='https://plus.unsplash.com/premium_photo-1795706482410-76c944eb0455?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D' />
        <Card user='Umer' age={36} img='https://plus.unsplash.com/premium_photo-1719618754072-fc516f6698b1?q=80&w=996&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D' />
        <Card user='Kashif' age={24} img='https://images.unsplash.com/photo-1680354463741-060f498a54c6?q=80&w=1028&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D' />
    </div>
  )
}

export default App



// import and export 

//  2 types of export ( default export and named export)

//  default export

export const arr = [10,20,30]

 

// named export

export const arr2 = [40,50,60]




// Real Dom vs Virtual Dom

// Real DOM ( you need to refresh complete dom either you only want change at specific place)

// Virtual DOM ( it make copy of real dom and when you click any button and on this any change occure in virtual dom after that chnage this virtual DOM compare itself with Real DOM if any change then apply that change only)



//  JSX (Javascript XML)


//  create React folder => npm create vite





