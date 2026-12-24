import './hookProcess.css'

const quartz=`
  <defs>
    <linearGradient id="quartz-body" x2="1" y2="1" gradientUnits="objectBoundingBox">
      <stop stop-color="#fff1c9"/><stop offset=".45" stop-color="#bf9671"/><stop offset="1" stop-color="#495e72"/>
    </linearGradient>
    <linearGradient id="quartz-plane" x2=".75" y2="1" gradientUnits="objectBoundingBox">
      <stop stop-color="#f8e4b7"/><stop offset=".73" stop-color="#b6c6c9"/><stop offset="1" stop-color="#48617a"/>
    </linearGradient>
  </defs>
  <ellipse cx="54" cy="60" rx="35" ry="4" fill="#05070c" opacity=".8"/>
  <path d="M25 49 30 29 40 26 48 12 65 7 79 22 84 40 72 55 55 60 36 57Z" fill="url(#quartz-body)"/>
  <path d="M25 49 40 40 45 57 36 57Z" fill="#87745f"/>
  <path d="M30 29 40 26 40 40 25 49Z" fill="#e0be8f"/>
  <path d="M40 26 57 24 55 48 45 57 40 40Z" fill="url(#quartz-plane)"/>
  <path d="M40 26 48 12 65 7 57 24Z" fill="#f3deb3"/>
  <path d="M65 7 79 22 69 31 57 24Z" fill="#e0d5bd"/>
  <path d="M57 24 69 31 65 48 55 48Z" fill="#acbdbf"/>
  <path d="M69 31 79 22 84 40 65 48Z" fill="#6a8296"/>
  <path d="M55 48 65 48 72 55 55 60 45 57Z" fill="#798da0"/>
  <path d="M30 29 40 26 48 12 65 7 79 22 84 40M40 26 57 24 65 7M55 48 57 24 69 31 79 22" fill="none" stroke="#ffefcc" stroke-opacity=".7" stroke-width=".9"/>
  <path d="m40 40 5-5 6 1 3-5m5 5 5-1 3 5 9 2m-37-1-6 3m11 2 5 2 2 5m6-3 3 5" fill="none" stroke="#fff4dd" stroke-width=".8" opacity=".55"/>
`

const wafer=`
  <defs>
    <linearGradient id="wafer-face" x2="1" y2=".9" gradientUnits="objectBoundingBox">
      <stop stop-color="#2d536b"/><stop offset=".28" stop-color="#9fb4c3"/><stop offset=".49" stop-color="#dfdbde"/>
      <stop offset=".53" stop-color="#c7b1c8"/><stop offset=".69" stop-color="#7e829e"/><stop offset="1" stop-color="#275570"/>
    </linearGradient>
    <linearGradient id="wafer-edge" x2="1" y2="0" gradientUnits="objectBoundingBox">
      <stop stop-color="#294155"/><stop offset=".58" stop-color="#7e87a9"/><stop offset="1" stop-color="#283b56"/>
    </linearGradient>
  </defs>
  <ellipse cx="55" cy="59" rx="41" ry="4" fill="#04070e" opacity=".85"/>
  <g transform="rotate(-10 54 33)">
    <path d="M14 34C14 23 32 15 54 15s40 8 40 19v6c0 10-18 18-40 18S14 50 14 40Z" fill="url(#wafer-edge)"/>
    <path d="M14 34C14 23 32 15 54 15s40 8 40 19-18 18-40 18l-3-2-4 2C28 50 14 43 14 34Z" fill="url(#wafer-face)" stroke="#bfe3f0" stroke-width=".7"/>
    <ellipse cx="54" cy="33.5" rx="37" ry="16" fill="none" stroke="#e6eff8" stroke-width=".55" opacity=".65"/>
    <path d="M20 35c0-8 16-15 34-15m-25 7c7-3 15-5 22-5m-19 25c8 2 17 3 23 3m5-3c9-1 18-3 24-7" fill="none" stroke="#f7f6ff" stroke-width=".65" opacity=".7"/>
    <path d="M17 44c6 7 21 12 35 12m8 0c12-1 26-4 31-10" fill="none" stroke="#a1bccf" stroke-width=".65" opacity=".55"/>
  </g>
`

const transistor=`
  <defs>
    <linearGradient id="switch-base" x2=".85" y2="1" gradientUnits="objectBoundingBox">
      <stop stop-color="#879aaf"/><stop offset=".5" stop-color="#576c8c"/><stop offset="1" stop-color="#313c5f"/>
    </linearGradient>
    <linearGradient id="switch-wire" x2="0" y2="1" gradientUnits="objectBoundingBox">
      <stop stop-color="#fff0b8"/><stop offset=".48" stop-color="#f8c87a"/><stop offset="1" stop-color="#b17a58"/>
    </linearGradient>
  </defs>
  <ellipse cx="53" cy="62" rx="40" ry="3" fill="#04070e" opacity=".85"/>
  <path d="M11 38 60 22 98 36v13L50 64 11 50Z" fill="#303d5a"/>
  <path d="M11 43 50 57 98 42v4L50 61 11 47Z" fill="#52637f"/>
  <path d="M11 38 60 22 98 36 50 52Z" fill="url(#switch-base)" stroke="#90a5b8" stroke-width=".7"/>
  <path d="M28 39 42 34 52 38 38 43Zm30 2 15-5 10 4-15 5Z" fill="#6adbd2" stroke="#9df6ee" stroke-width=".65"/>
  <path d="M37 35 61 26 73 30v5L49 44l-12-4Z" fill="#498887"/>
  <path d="M37 35 61 26 73 30 49 39Z" fill="#b4f5e9" stroke="#d3fff3" stroke-width=".55"/>
  <path d="M34 37V21m38 20V25M60 29V13" stroke="#6d452e" stroke-width="5"/>
  <path d="M34 37V21L18 15m54 26V25l21-8M60 29V13l14-5" fill="none" stroke="url(#switch-wire)" stroke-width="3.8" stroke-linecap="square" stroke-linejoin="round"/>
  <path d="m18 14 16 6m26-8 14-5m-2 17 21-8" fill="none" stroke="#fff3cf" stroke-width="1"/>
  <path d="M12 48 50 62l47-15m-47 5v10" fill="none" stroke="#8298b7" stroke-width=".65"/>
`

const steps=[
  {label:'Quartz',action:'Contains silicon',detail:'A grain of quartz holds silicon bonded to oxygen.',art:quartz},
  {label:'Silicon wafer',action:'Purify & slice',detail:'Factories extract and purify the silicon, grow a crystal, then slice it into wafers.',art:wafer},
  {label:'Transistor',action:'Pattern & wire',detail:'Factories pattern layers on the wafer to make tiny switches, then link them with metal wires.',art:transistor}
]

export function createProcess(redraw){
  const panel=document.createElement('section')
  panel.className='quartz-process'
  panel.setAttribute('aria-label','From quartz to transistor')
  panel.innerHTML=`
    <div class="quartz-process-steps" role="group" aria-label="Explore chipmaking">
      ${steps.map(({label,action,art})=>`
        <button type="button" aria-pressed="false">
          <svg viewBox="0 0 108 68" aria-hidden="true">${art}</svg>
          <strong>${label}</strong><span>${action}</span>
        </button>
      `).join('')}
    </div>
    <p class="quartz-process-detail" aria-live="polite"></p>
    <p class="quartz-process-note">Many manufacturing steps omitted.</p>
  `
  const buttons=[...panel.querySelectorAll('button')]
  const detail=panel.querySelector('.quartz-process-detail')
  let scrollStep=-1,selected=-1,shown=-1,lastTilt
  buttons.forEach((button,index)=>button.addEventListener('click',()=>{
    selected=index
    redraw()
  }))

  return {
    panel,
    reset(){
      scrollStep=selected=-1
    },
    update(progress,tilt,reduced){
      const upcoming=progress<.29?0:progress<.62?1:2
      if(upcoming!==scrollStep){
        scrollStep=upcoming
        selected=-1
      }
      const active=selected===-1?scrollStep:selected
      if(active!==shown){
        shown=active
        buttons.forEach((button,index)=>button.setAttribute('aria-pressed',String(index===active)))
        detail.textContent=steps[active].detail
      }
      const angle=reduced?0:Math.round(tilt*10)
      if(angle!==lastTilt){
        lastTilt=angle
        panel.style.setProperty('--quartz-tilt',angle+'deg')
      }
    }
  }
}
