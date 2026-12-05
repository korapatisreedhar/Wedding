import React from 'react'

export default function Gate({ state, onOpen }) {
  if (state === 'done') return null
  return (
    <div id="gate" className={state === 'open' ? 'open' : ''}>
      <div className="container-fluid p-0 gate-layout">
        <img className="gate-background" src="/assets/wedding-banner.png" alt="Wedding invitation for Pavani and Kishore Babu" />
        <div className="gc">
          <button className="btn" onClick={onOpen}>Open the invitation</button>
        </div>
      </div>
    </div>
  )
}
