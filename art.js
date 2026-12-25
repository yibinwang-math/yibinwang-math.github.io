// Line drawings for the covers are generated from the same parametric surfaces
// used in the examples. Each cover is self-contained and scales with the card.
function cover(type) {
  const mesh = (shape, rows, cols, steps) => {
    const p = (u,v) => shape(u,v).map(x=>x.toFixed(1)).join(',')
    const line = (f, amount) => Array.from({length:amount+1},(_,i) => f(i/amount)).join(' ')
    const lines = []
    for(let i=0;i<rows;i++) for(let j=0;j<cols;j++){
      let u=i/rows,v=j/cols,du=1/rows,dv=1/cols
      const d=line(t=>p(u+t*du,v),steps)+' '+line(t=>p(u+du,v+t*dv),steps)+' '+line(t=>p(u+(1-t)*du,v+dv),steps)+' '+line(t=>p(u,v+(1-t)*dv),steps)
      lines.push([shape(u+du/2,v+dv/2)[2],d])
    }
    return lines.sort(([a],[b])=>a-b).map(([,d])=>'<polygon points="'+d.replace(/,[-\d]+\.\d(?= |$)/g,'')+'"/>').join('')
  }
  const {sin,cos,PI} = Math
  let figure, annotations
  if(type==='torus'){
    figure='<g transform="rotate(-16 200 81)">'+mesh((u,v)=>{
      const a=2*PI*u,b=2*PI*v,r=68+29*cos(b),z=29*sin(b),y=r*sin(a)
      return [200+r*cos(a),81+0.47*y-0.88*z,0.88*y+0.47*z]
    },32,14,3)+'</g>'
    annotations='<text x="54" y="63" transform="rotate(-11 54 63)">π₁(X)</text><text x="306" y="126" transform="rotate(6 306 126)">T²</text>'
  } else if(type==='diagram'){
    figure='<g fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M144 46h103l-7-5m7 5-7 5M144 118h103l-7-5m7 5-7 5M124 61v40l-5-7m5 7 5-7M272 61v40l-5-7m5 7 5-7"/><path stroke-dasharray="4 5" d="M144 54l106 52"/><path d="m247 99 4 8h-9"/></g><g fill="currentColor" stroke="none" font-size="30"><text x="113" y="54">A</text><text x="261" y="54">B</text><text x="113" y="126">C</text><text x="261" y="126">D</text><text x="189" y="33" font-size="23">f</text><text x="99" y="85" font-size="23">g</text></g>'
    annotations='<text x="34" y="112" transform="rotate(-15 34 112)">⊗</text><text x="308" y="59" transform="rotate(9 308 59)">𝒞</text>'
  } else {
    figure=mesh((u,v)=>{
      let a=2*u-1,b=2*v-1
      return [200+62*a+50*b,82-24*a+19*b+47*(a*a-b*b),b-a]
    },16,14,2)
    annotations='<text x="43" y="72" transform="rotate(-10 43 72)">𝒪<tspan dy="4" font-size="16">X</tspan></text><text x="291" y="116" transform="rotate(-9 291 116)">f : X → Y</text>'
  }
  return '<div class="art '+type+'" aria-hidden="true"><svg viewBox="0 0 400 164" fill="none"><g stroke="currentColor" stroke-width="1" stroke-linejoin="round" fill="var(--mesh)">'+figure+'</g><g fill="currentColor" opacity=".78" font-family="Caveat,serif" font-size="25">'+annotations+'</g><g stroke="currentColor" stroke-width="1.6" opacity=".8" stroke-linecap="round" stroke-linejoin="round"><path d="M63 95q.5 9 8 11-8 1-9 10-.5-9-8-10 8-2 9-11ZM327 71q.5 10 10 12-10 2-10 12-1-10-9-12 8-1 9-12Zm18 19v9m-4-4h8M86 37v10m-4-5h8M295 23v12m-5-6h10"/></g></svg></div>'
}
