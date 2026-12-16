def snapshot(page):
    return page.evaluate("""({
      waveTime:__game.state.waveTime, player:{...__game.state.player},
      enemies:__game.state.enemies.map(({x,y,hp})=>({x,y,hp})),
      projectiles:__game.state.projectiles.map(({x,y,life})=>({x,y,life})),
      enemyProjectiles:__game.state.enemyProjectiles.map(({x,y,life})=>({x,y,life}))
    })""")


def run(page, url, evidence):
    page.goto(url, wait_until='networkidle')
    page.get_by_role('button', name='开始游戏', exact=True).click()
    page.wait_for_timeout(500)
    initial_x = page.evaluate('__game.state.player.x')
    page.keyboard.down('KeyD')
    page.wait_for_timeout(350)
    page.keyboard.up('KeyD')
    evidence.check('WASD moves the player', page.evaluate('__game.state.player.x') > initial_x)
    page.evaluate("""() => {
      __game.state.enemies.push({id:90001,type:'shooter',x:900,y:200,hp:100,maxHp:100,speed:0,damage:1,radius:17,hit:0,attackCooldown:0});
      __game.state.projectiles.push({x:400,y:400,vx:50,vy:0,damage:1,life:3,hit:new Set(),remaining:1,color:'#fff'});
    }""")
    page.wait_for_function("__game.state.enemyProjectiles.length > 0")
    page.wait_for_timeout(30)

    page.locator('#pause').click()
    page.get_by_role('heading', name='战斗已暂停', exact=True).wait_for()
    frozen = snapshot(page)
    page.keyboard.down('KeyW')
    page.wait_for_timeout(600)
    page.keyboard.up('KeyW')
    evidence.check('Pause button displays a rendered pause scene', page.locator('#pause').get_attribute('aria-pressed') == 'true')
    evidence.check('Both player and enemy projectiles are present before freezing', len(frozen['projectiles']) > 0 and len(frozen['enemyProjectiles']) > 0, {'player': len(frozen['projectiles']), 'enemy': len(frozen['enemyProjectiles'])})
    evidence.check('Timer, enemies, projectiles and player freeze', snapshot(page) == frozen)
    evidence.screenshot(page, 'pause')

    page.get_by_role('button', name='继续战斗', exact=True).click()
    resumed_time = page.evaluate('__game.state.waveTime')
    page.wait_for_timeout(350)
    evidence.check('Resume button continues without resetting the run', page.evaluate('__game.state.player.x') == frozen['player']['x'])
    evidence.check('Timer advances after resuming', page.evaluate('__game.state.waveTime') > resumed_time)
    page.keyboard.press('Space')
    evidence.check('Space pauses combat', page.evaluate('__game.state.phase') == 'paused')
    page.keyboard.press('Space')
    evidence.check('Space resumes combat', page.evaluate('__game.state.phase') == 'combat')
    page.locator('#pause').click()
    page.get_by_role('button', name='返回角色选择', exact=True).click()
    page.get_by_role('heading', name='准备出发', exact=True).wait_for()
    evidence.check('Pause menu returns to character selection', page.evaluate('__game.state.phase') == 'menu')
    page.get_by_role('button', name='开始游戏', exact=True).click()
    restarted = page.evaluate("({phase:__game.state.phase,wave:__game.state.wave,time:__game.state.waveTime,materials:__game.state.materials,x:__game.state.player.x,y:__game.state.player.y})")
    evidence.check('Starting from the menu creates a fresh run', restarted['phase'] == 'combat' and restarted['wave'] == 1 and restarted['time'] < 1 and restarted['materials'] == 0 and restarted['x'] == 600 and restarted['y'] == 350, restarted)
    evidence.check('Rendered controls stay inside the configured viewport', page.evaluate('document.documentElement.scrollWidth <= window.innerWidth'))
