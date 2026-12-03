import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)


// var h1 = document.createElement('h1')

// h1.innerHTML = 'Hello from JS'

// document.body.appendChild(h1)


//  default import & export

// variable name can be any not necessary of parent file's name

// import array from './App.jsx'

// console.log('this is default import and export ', array)



// name import & export

//  only parent file's name can be use in import file with in {} curly braces

// import {arr2} from './App.jsx'
// import card from './componenets/card.jsx'

// console.log('this is named import and export ', arr2)




// Real Dom vs Virtual Dom