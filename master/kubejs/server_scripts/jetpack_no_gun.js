PlayerEvents.tick(event => {
    const player = event.player;
    if (player.age % 5 !== 0) return;

    const chest = player.chestArmorItem.id;
    const isJetpack = chest === 'create_jetpack:jetpack' || chest === 'create_jetpack:netherite_jetpack';

    if (isJetpack && player.mainHandItem.id === 'tacz:modern_kinetic_gun') {
        player.drop(true);
        player.displayClientMessage('§6Ты не удержал оружие в полёте!', true);
        player.tell('§7Слишком тяжело быть летающим джаггернаутом.');
        player.level.playSound(null, player.x, player.y, player.z, 'minecraft:block.anvil.land', 'players', 0.4, 0.8);
    }
});
