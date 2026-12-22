ServerEvents.recipes(event => {
  let inter = 'kubejs:incomplete_enchanted_golden_apple'

  // 1. Последовательная сборка Зачарованного золотого яблока (32 круга)
  event.recipes.create.sequenced_assembly([
    Item.of('minecraft:enchanted_golden_apple').withChance(0.80),
    Item.of('kubejs:unstable_golden_core').withChance(0.10),
    Item.of('create_enchantment_industry:super_experience_block').withChance(0.05),
    Item.of('minecraft:totem_of_undying').withChance(0.05)
  ], 'minecraft:golden_apple', [
    event.recipes.create.deploying(inter, [inter, 'minecraft:gold_block']),
    event.recipes.create.deploying(inter, [inter, 'minecraft:gold_block']),
    event.recipes.create.deploying(inter, [inter, 'create_enchantment_industry:super_experience_nugget']),
    event.recipes.create.pressing(inter, inter)
  ]).transitionalItem(inter).loops(32)

  // 2. Крафт Тотема бессмертия (Вариант 1: через Зачарованное золотое яблоко, 7x7)
  event.recipes.create.mechanical_crafting('minecraft:totem_of_undying', [
    '  G G  ',
    ' GEGEG ',
    'GGGGGGG',
    'GGGAGGG',
    '  GEG  ',
    '  GGG  ',
    '   G   '
  ], {
    G: 'minecraft:gold_block',
    E: 'minecraft:emerald_block',
    A: 'minecraft:enchanted_golden_apple'
  })

  // 3. Крафт Тотема бессмертия (Вариант 2: через 1 Незеритовый слиток и Слезу гаста, 7x7)
  event.recipes.create.mechanical_crafting('minecraft:totem_of_undying', [
    '  G G  ',
    ' GEGEG ',
    'GGGGGGG',
    'GGGNGGG',
    '  GTG  ',
    '  GGG  ',
    '   G   '
  ], {
    G: 'minecraft:gold_block',
    E: 'minecraft:emerald_block',
    N: 'minecraft:netherite_ingot',
    T: 'minecraft:ghast_tear'
  })
})

// 4. Взрыв нестабильного ядра при падении на землю
LevelEvents.tick(event => {
  if (event.level.time % 2 !== 0) return

  event.level.getEntities().forEach(entity => {
    if (entity.type == 'minecraft:item' && entity.onGround() && entity.item.id == 'kubejs:unstable_golden_core') {
      let x = entity.x
      let y = entity.y
      let z = entity.z
      entity.kill()
      event.server.runCommandSilent(`execute in ${event.level.dimension} run summon minecraft:creeper ${x} ${y} ${z} {Fuse:0,ignited:1b,powered:1b,ExplosionRadius:8b}`)
    }
  })
})
