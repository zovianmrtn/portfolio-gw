import { profile } from './content'
import { drawPanel, blue, navy } from './retroArt'

export const skills = ['Network Administration', 'LAN Switching', 'Ruckus']

type Context = CanvasRenderingContext2D

export function badge(portrait?: HTMLImageElement) {
  const canvas = document.createElement('canvas')
  canvas.width = 864
  canvas.height = 1215
  const c = canvas.getContext('2d')!
  c.scale(3,3)

  c.fillStyle='white'
  c.fillRect(0,0,288,405)
  drawPanel(c,portrait)

  if (portrait) {
    c.textAlign='center'
    c.fillStyle=navy
    c.font='bold 24px Arial'
    c.fillText(profile.name,144,281,263)
    c.fillStyle=blue
    c.font='16px Arial'
    c.fillText(profile.role,144,309)
    c.textAlign='left'
  } else {
    skills.forEach((skill,i)=>{
      const y=223+i*43
      c.fillStyle=blue
      c.font='bold 14px monospace'
      c.fillText('0'+(i+1),19,y)
      c.fillStyle=navy
      c.font='bold 17px Arial'
      c.fillText(skill,52,y)
    })
  }

  c.fillStyle=navy
  c.fillRect(0,338,288,67)
  c.fillStyle='#e4ebff'
  const end=portrait ? 165 : 269
  for(let x=18;x<end;) {
    const w=1+(x*13%5)
    c.fillRect(x,357,w,29)
    x+=w+1+(x%3)
  }
  if (portrait) drawSocialMarks(c,'white')
  return canvas
}

function drawSocialMarks(c: CanvasRenderingContext2D, ink: string) {
  c.save()
  c.translate(191,357)
  c.scale(1.875,1.875)
  c.fillStyle=ink
  // GitHub mark, 16-unit grid.
  c.fill(new Path2D('M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38v-1.49c-2.23.48-2.7-.95-2.7-.95-.36-.93-.89-1.17-.89-1.17-.73-.5.05-.49.05-.49.81.06 1.23.83 1.23.83.71 1.22 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.65-.89-3.65-3.96 0-.87.31-1.59.82-2.15-.08-.2-.35-1.02.08-2.12 0 0 .67-.22 2.2.82A7.7 7.7 0 0 1 8 3.85c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.43 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.08-1.88 3.75-3.66 3.95.29.25.54.74.54 1.49v2.2c0 .21.15.46.55.38A8 8 0 0 0 8 0Z'))
  c.restore()
  c.save()
  c.translate(-3,-2)
  c.beginPath()
  c.roundRect(243,359,30,30,3)
  c.fillStyle=ink
  c.fill()
  c.fillStyle=navy
  c.fillRect(247,370,5,15)
  c.beginPath()
  c.arc(249.5,365.5,2.7,0,2*Math.PI)
  c.fill()
  c.fill(new Path2D('M255 370h4.5v2q1.5-2.5 4.5-2.5 5 0 5 6v9.5h-4.6v-8.4q0-3-2.2-3-2.6 0-2.6 3.4v8H255Z'))
  c.restore()
}
