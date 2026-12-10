const lastSprintTick = {};
const lastHurtTick = {};
const sessionHintShown = {};

PlayerEvents.loggedIn(event => {
    const uuid = event.player.uuid.toString();
    delete sessionHintShown[uuid];
});

PlayerEvents.loggedOut(event => {
    const uuid = event.player.uuid.toString();
    delete lastSprintTick[uuid];
    delete lastHurtTick[uuid];
    delete sessionHintShown[uuid];
});

PlayerEvents.tick(event => {
    const player = event.player;
    if (player.level.isClientSide()) return;

    if (player.sprinting) {
        lastSprintTick[player.uuid.toString()] = player.age;
    }
});

EntityEvents.hurt(event => {
    const entity = event.entity;
    if (!entity.isPlayer() || entity.level.isClientSide()) return;

    lastHurtTick[entity.uuid.toString()] = entity.age;
});

BlockEvents.rightClicked(event => {
    const player = event.player;
    if (!player || player.level.isClientSide() || player.isCreative()) return;

    const item = event.item;
    if (!item || !item.isBlock()) return;

    // При падении с высоты > 3 блоков все запреты на строительство снимаются
    if (player.fallDistance > 3.0) return;

    const uuid = player.uuid.toString();
    const now = player.age;
    const sprintAgo = now - (lastSprintTick[uuid] || -999);
    const hurtAgo = now - (lastHurtTick[uuid] || -999);

    let blocked = false;

    if (hurtAgo < 60) {
        const left = ((60 - hurtAgo) / 20).toFixed(1);
        player.displayClientMessage(`§cСлишком больно... (${left}с)`, true);
        blocked = true;
    } else if (player.sprinting || sprintAgo < 20) {
        if (player.sprinting) {
            player.displayClientMessage('§eНужно отдышаться...', true);
        } else {
            const left = ((20 - sprintAgo) / 20).toFixed(1);
            player.displayClientMessage(`§eНужно отдышаться... (${left}с)`, true);
        }
        blocked = true;
    }

    if (blocked) {
        if (!sessionHintShown[uuid]) {
            sessionHintShown[uuid] = true;
            player.tell('§7[Подсказка] Строительство блокируется на бегу (и 1 сек. после), а также на 3 сек. после получения урона. При падении с высоты более 3 блоков запрет снимается.');
        }
        event.cancel();
    }
});
