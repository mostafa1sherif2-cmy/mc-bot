const mineflayer = require('mineflayer')

function createBot(name) {
  const bot = mineflayer.createBot({
    host: 'mostafagames.aternos.me',
    port: 25565,
    username: name,
    version: false
  })
  bot.on('login', () => console.log(name + ' دخل السيرفر'))
  bot.on('spawn', () => console.log(name + ' ظهر في العالم'))
  bot.on('end', () => {
    console.log(name + ' خرج، هيرجع بعد 5 ثواني')
    setTimeout(() => createBot(name), 5000)
  })
  bot.on('error', (e) => console.log(name + ' خطأ: ' + e.message))
}

createBot('Bot1')
createBot('Bot2')

// عشان Render يفضل شغال
require('http').createServer((req,res)=>res.end('Bot is running')).listen(process.env.PORT || 3000)
