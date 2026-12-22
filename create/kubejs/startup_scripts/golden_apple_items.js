StartupEvents.registry('item', event => {
  // Промежуточное яблоко для Create (не стакается)
  event.create('incomplete_enchanted_golden_apple', 'create:sequenced_assembly')
    .displayName('Заготовка зачарованного золотого яблока')
    .texture('minecraft:item/golden_apple')
    .glow(true)
    .maxStackSize(1)

  // Взрывающееся ядро (не стакается)
  event.create('unstable_golden_core')
    .displayName('§c§lНестабильное золотое ядро')
    .tooltip('§6Осторожно! Взрывается при падении на твердую поверхность!')
    .texture('minecraft:item/fire_charge')
    .glow(true)
    .maxStackSize(1)
})

// Делаем готовое Зачарованное золотое яблоко не стакающимся (макс. 1 в слоте)
ItemEvents.modification(event => {
  event.modify('minecraft:enchanted_golden_apple', item => {
    item.maxStackSize = 1
  })
})
