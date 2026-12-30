import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
import { preview } from 'vite'

const server = await preview({ preview: { host:'127.0.0.1',port:4173 } })
let browser
try {
  browser = await chromium.launch({ channel:'chrome' })
  const page = await browser.newPage()
  const errors = []
  const profiles = {
    GitHub: 'https://github.com/zovianmrtn',
    LinkedIn: 'https://www.linkedin.com/in/zovianmartin/',
  }
  for (const url of Object.values(profiles)) {
    await page.context().route(url,route=>route.fulfill({body:'Profile link test'}))
  }
  page.on('pageerror', e => errors.push(e.message))
  page.on('console', msg => { if(msg.type() === 'error') errors.push(msg.text()) })
  await page.goto(server.resolvedUrls.local[0])
  for (const [width,height] of [[360,740],[390,844],[768,1024],[1024,768],[1366,768],[1440,900]]) {
    await page.setViewportSize({width,height})
    for (const lang of ['en','id']) {
      await page.getByRole('button',{name:lang==='en'?'English':'Bahasa Indonesia'}).click()
      await page.locator('html[lang='+lang+']').waitFor()
      assert.equal(await page.locator('h1').textContent(),'Reyhan Zovian Martin')
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width)
    }
    page.setDefaultTimeout(2500)
    const active = page.locator('section[data-active=true]')
    const control = name => active.getByRole('button',{name,exact:true}).click()
    for (let i=0;i<6;i++) {
      await page.locator('.shortcuts button').nth(i).click()
      assert.equal(await active.getAttribute('id'),'win-'+i)
      if (i) await control('Tutup')
    }
    await control('Lihat pengalaman')
    await control('Maksimalkan')
    await control('Pulihkan')
    await control('Minimalkan')
    await page.locator('.tasks button').last().click()
    assert.equal(await active.getAttribute('id'),'win-1')
    await page.keyboard.press('Escape')
    await control('Kontak')
    for (const [name,url] of Object.entries(profiles)) {
      assert.equal(await active.getByRole('link',{name}).getAttribute('href'),url)
    }
    await control('Tutup')
    await page.locator('#start').click()
    await page.locator('.programs button').nth(3).click()
    assert.equal(await active.getAttribute('id'),'win-3')
    await control('Tutup')
    if (width >= 1024) {
      const title = await active.locator('.title-bar strong').boundingBox()
      await page.mouse.move(title.x+10,title.y+10)
      await page.mouse.down()
      await page.mouse.move(width-1,height-1,{steps:5})
      await page.mouse.up()
      const rect = await active.boundingBox()
      assert.ok(rect.x > title.x && Math.abs(rect.x+rect.width-width)<1)
      assert.ok(rect.y+rect.height <= height-45)
      await control('Tutup')
      await page.locator('.shortcuts button').first().click()
    }
    if (width===360 || width===1366) {
      for (const [name,url] of Object.entries(profiles)) {
        const link=page.locator('.badge-links').getByRole('link',{name})
        const popup=page.waitForEvent('popup')
        await link.click()
        const tab=await popup
        await tab.waitForURL(url)
        await tab.close()
        assert.equal(await page.locator('.lanyard').getAttribute('aria-pressed'),'false')
      }
    }
    console.log(width,'OK')
  }
  const card=page.locator('.lanyard')
  assert.equal(await card.textContent(),'Klik aku')
  const bounds=await card.boundingBox()
  const capture=()=>page.screenshot({clip:{
    x:bounds.x+bounds.width*.15,y:bounds.y+bounds.height*.4,
    width:bounds.width*.7,height:bounds.height*.5,
  }})
  await page.waitForTimeout(400)
  const front=await capture()
  await card.click()
  assert.equal(await card.getAttribute('aria-pressed'),'true')
  await page.waitForTimeout(350)
  assert.equal(await page.locator('.badge-links').isVisible(),false)
  const back=await capture()
  assert.ok(!back.equals(front))
  await page.waitForTimeout(300)
  assert.ok(back.equals(await capture()),'Card should stop after flipping')
  await card.press('Enter')
  await page.waitForTimeout(350)
  const returned=await capture()
  assert.ok(!back.equals(returned),'Card should leave the back face')
  await page.waitForTimeout(300)
  assert.ok(returned.equals(await capture()),'Front face should stop moving')
  assert.equal(await card.getAttribute('aria-pressed'),'false')
  const box=await card.boundingBox()
  await page.mouse.move(box.x+box.width/2,box.y+box.height*.6)
  await page.mouse.down()
  await page.mouse.move(box.x+10,box.y+box.height*.6,{steps:6})
  await page.mouse.move(box.x+10,box.y+box.height*.75,{steps:5})
  await page.mouse.up()
  assert.equal(await card.getAttribute('aria-pressed'),'false')
  await card.click()
  assert.equal(await card.getAttribute('aria-pressed'),'true')
  console.log('WebGL active:', await card.getAttribute('data-ready'))
  await page.addInitScript(()=>{
    const get=HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext=function(type,...args) {
      return type==='webgl2' ? null : get.call(this,type,...args)
    }
  })
  await page.reload()
  await card.click()
  assert.equal(await card.getAttribute('aria-pressed'),'true')
  assert.equal(await card.getAttribute('data-ready'),'false')
  assert.deepEqual(errors,[])
} finally {
  await browser?.close()
  await server.close()
}
