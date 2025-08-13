import React,{useState} from 'react'

import { Link } from 'react-router-dom'
const Payform = () => {
     const [menu,setMenu]=useState("telebirr");
  return (
    <div className='payform'>
        <ul>
            
        
           <li onClick={()=>{setMenu("telebirr")}}><Link style={{textDecoration: 'none'}} to='/'>telebir</Link> {menu==="telebirr"?<hr/>:<></>}</li>
            <li onClick={()=>{setMenu("abysiniya")}}><Link style={{textDecoration: 'none'}} to='/abysiniya'>abysiniya bank</Link> {menu==="abysiniya"?<hr/>:<></>}</li>
            <li onClick={()=>{setMenu("commercial")}}><Link style={{textDecoration: 'none'}}  to='/commercial'>commercial bank</Link> {menu==="commercial"?<hr/>:<></>}   </li>
            </ul>
    </div>
  )
}

  

export default Payform