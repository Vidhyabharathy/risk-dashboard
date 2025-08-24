import React from 'react'
import './Warning.css'

const Warning = () => {
  return (
    <div className='data-warning'>
         <div className='data-header'>
        <h4>⚠️ Data Limitations Identified</h4>
            <p>Trend Analysis: Historical assessment comparisons require multiple assessment dates. Currently showing point-in-time data.</p>
         </div>
      
    </div>
  )
}

export default Warning
