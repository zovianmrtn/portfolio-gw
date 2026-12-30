type Context = CanvasRenderingContext2D

export const navy = '#142143'
export const blue = '#344f9c'
const ice = '#acccff'

function dot(c: Context, x: number, y: number, size: number, color: string) {
  c.beginPath()
  c.arc(x,y,size,0,2*Math.PI)
  c.fillStyle=color
  c.fill()
}

export function drawStrap(c: Context) {
  const fabric=c.createLinearGradient(0,0,120,0)
  fabric.addColorStop(0,'#102c71')
  fabric.addColorStop(.5,'#204eab')
  fabric.addColorStop(1,'#0b2e80')
  c.fillStyle=fabric
  c.fillRect(0,0,120,600)
  for(const x of [4,110]) {
    c.fillStyle=ice
    c.fillRect(x,0,6,600)
    c.fillStyle='#b0ccff'
    for(let y=0;y<600;y+=14) c.fillRect(x<10 ? 14 : 103,y,3,7)
  }
  c.fillStyle='#001c4625'
  for(let y=0;y<600;y+=5) c.fillRect(0,y,120,2)
}

export function drawPanel(c: Context, portrait?: HTMLImageElement) {
  const height = portrait ? 244 : 184
  c.save()
  c.beginPath()
  c.rect(0,0,288,height)
  c.clip()
  const paper=c.createLinearGradient(0,0,288,height)
  paper.addColorStop(0,'#f5f6fd')
  paper.addColorStop(1,'#d2ddfa')
  c.fillStyle=paper
  c.fillRect(0,0,288,height)

  // Fine offset arcs and halftone print, shared by both faces.
  c.strokeStyle='#6a83bc50'
  for(let i=0;i<14;i++) {
    c.beginPath()
    c.ellipse(129,178,199+i*6,88+i*5,-.62,0,Math.PI*2)
    c.stroke()
  }
  for(let x=0;x<288;x+=6) {
    for(let y=0;y<height;y+=6) {
      const radius=1.6-Math.hypot(x,height-y)/91
      if(radius>0) dot(c,x,y,radius,'#3f5dab99')
    }
  }
  if(portrait) {
    const disk=c.createLinearGradient(0,35,0,244)
    disk.addColorStop(0,'#a3baf5')
    disk.addColorStop(1,'#536fc5')
    c.fillStyle=disk
    c.beginPath()
    c.arc(144,148,108,0,2*Math.PI)
    c.fill()
    c.drawImage(portrait,26,12,236,236*4/3)
  } else {
    c.fillStyle=blue
    c.font='bold 16px monospace'
    c.fillText('> whoami',21,73)
    c.font='bold 43px monospace'
    c.fillStyle=navy
    c.fillText('zovian',19,125)
    c.fillStyle=blue
    c.fillRect(181,122,22,4)
  }
  c.restore()
}
