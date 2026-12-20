import { chromium } from 'playwright';
import assert from 'node:assert/strict';
const browser=await chromium.launch();
try {
 for(const width of [390,768,1440]){
 const page=await browser.newPage({viewport:{width,height:900}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:8000/digital-studio/');
 assert.equal(await page.title(),'Digital Studio | TECVORIA Arbeitsprobe');
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Horizontal overflow');
 await page.locator('[data-filter="web"]').click();
 assert.equal(await page.locator('[data-category]:visible').count(),1);
 await page.locator('[data-filter="all"]').click();
 assert.equal(await page.locator('[data-category]:visible').count(),3);
 await page.locator('#theme').click();
 assert.equal(await page.locator('#theme').getAttribute('aria-pressed'),'true');
 await page.locator('[name=name]').fill('Demo');
 await page.locator('[name=email]').fill('demo@example.com');
 await page.locator('[name=message]').fill('Dies ist ein Testprojekt.');
 await page.locator('form button').click();
 assert.match(await page.locator('#status').innerText(),/erfolgreich geprüft/);
 assert.deepEqual(errors,[]);
 await page.close();
 }
 console.log('Browser checks passed at 390, 768 and 1440 px');
}finally{await browser.close();}
