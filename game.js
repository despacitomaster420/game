class MenuScene extends Phaser.Scene {
    constructor() {
        super({ key: 'MenuScene' });
    }

    preload() {
        this.load.image('P1idle', 'assets/images/P1idle.png');
        this.load.image('P1jumping', 'assets/images/P1jumping.png');
        this.load.image('P1moving', 'assets/images/P1moving.png');
        this.load.image('P1moving_1', 'assets/images/P1moving_1.png');
        this.load.image('P1stopmoving', 'assets/images/P1stopmoving.png');
        this.load.image('P1shoot', 'assets/images/P1shoot.png');
        this.load.image('P1punch', 'assets/images/P1punch.png');
        this.load.image('P1downed', 'assets/images/P1downed.png');

        this.load.image('P2idle', 'assets/images/P2idle.png');
        this.load.image('P2jumping', 'assets/images/P2jumping.png');
        this.load.image('P2moving', 'assets/images/P2moving.png');
        this.load.image('P2moving_1', 'assets/images/P2moving_1.png');
        this.load.image('P2stopmoving', 'assets/images/P2stopmoving.png');
        this.load.image('P2punch', 'assets/images/P2punch.png');
        this.load.image('P2punch1', 'assets/images/P2punch1.png');
        this.load.image('P2shoot', 'assets/images/P2shoot.png');
        this.load.image('P2downed', 'assets/images/P2downed.png');
    }

    create() {
        this.add.text(400, 200, '2-Player Survival', {
            fontSize: '48px',
            fill: '#fff',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        this.add.text(400, 260, 'Arcade Game', {
            fontSize: '32px',
            fill: '#0f0',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        const startButton = this.add.rectangle(400, 350, 200, 60, 0x00ff00)
            .setInteractive();

        this.add.text(400, 350, 'START', {
            fontSize: '24px',
            fill: '#000',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        startButton.on('pointerdown', () => {
            this.scene.start('GameScene');
        });
    }
}

// Game Scene
class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });
    }

    preload() {
        const ASSET_VER = Date.now();

        this.load.image('P1idle', 'assets/images/P1idle.png');
        this.load.image('P1jumping', 'assets/images/P1jumping.png');
        this.load.image('P1moving', 'assets/images/P1moving.png');
        this.load.image('P1moving_1', 'assets/images/P1moving_1.png');
        this.load.image('P1stopmoving', 'assets/images/P1stopmoving.png');
        this.load.image('P1shoot', 'assets/images/P1shoot.png');
        this.load.image('P1punch', 'assets/images/P1punch.png');
        this.load.image('P1downed', 'assets/images/P1downed.png');

        this.load.image('P2idle', 'assets/images/P2idle.png');
        this.load.image('P2jumping', 'assets/images/P2jumping.png');
        this.load.image('P2moving', 'assets/images/P2moving.png');
        this.load.image('P2moving_1', 'assets/images/P2moving_1.png');
        this.load.image('P2stopmoving', 'assets/images/P2stopmoving.png');
        this.load.image('P2punch', 'assets/images/P2punch.png');
        this.load.image('P2punch1', 'assets/images/P2punch1.png');
        this.load.image('P2shoot', 'assets/images/P2shoot.png');
        this.load.image('P2downed', 'assets/images/P2downed.png');

        this.load.image('playstage', 'assets/images/playstage.png?v=' + ASSET_VER);

        this.load.image('shaderlayer', 'assets/images/shaderlayer.png?v=' + ASSET_VER);
        this.load.image('shaderlayer1', 'assets/images/shaderlayer1.png?v=' + ASSET_VER);
        this.load.image('shaderlayer2', 'assets/images/shaderlayer2.png?v=' + ASSET_VER);
        this.load.image('shaderlayer3', 'assets/images/shaderlayer3.png?v=' + ASSET_VER);
        this.load.image('shaderlayer4', 'assets/images/shaderlayer4.png?v=' + ASSET_VER);

        this.load.spritesheet('bat', 'assets/images/batsprite.png?v=' + ASSET_VER, {
            frameWidth: 32,
            frameHeight: 32
        });

        // Items
        this.load.image('smg', 'assets/images/smg.png?v=' + ASSET_VER);
        this.load.image('shotgun', 'assets/images/shotgun.png?v=' + ASSET_VER);
        this.load.image('cbow', 'assets/images/cbow.png?v=' + ASSET_VER);
        this.load.image('bscroll', 'assets/images/bscroll.png?v=' + ASSET_VER);
        this.load.image('ebook', 'assets/images/ebook.png?v=' + ASSET_VER);
        this.load.image('bwings', 'assets/images/bwings.png?v=' + ASSET_VER);

        this.load.audio('walk', 'assets/audio/walk.mp3');
        this.load.audio('jump', 'assets/audio/jump.mp3');
        this.load.audio('punch', 'assets/audio/punch.mp3?v=' + Date.now());
        this.load.audio('shoot', 'assets/audio/shoot.mp3');

        // SMG reload SFX
        this.load.audio('smgreload', 'assets/audio/smgreload.mp3?v=' + Date.now());

        // Shotgun SFX
        this.load.audio('shotgun_reload', 'assets/audio/shotgun_reload.mp3?v=' + Date.now());
        this.load.audio('shotgun_shot', 'assets/audio/shotgun_shot.mp3?v=' + Date.now());
    }

    create() {
        // Create transparent texture for blink
        const graphics = this.make.graphics({ x: 0, y: 0, add: false });
        graphics.fillStyle(0x000000, 0);
        graphics.fillRect(0, 0, 32, 32);
        graphics.generateTexture('transparent', 32, 32);
        graphics.destroy();

        // ===== BACKGROUND =====
        this.cameras.main.setBackgroundColor('#131A1A');
        const bgBase = this.add.sprite(400, 300, 'playstage');
        bgBase.setDepth(-2);

        // ===== GAME STATE =====
        this.gameTime = 0;
        this.gameOver = false;

        // ===== CONSTANTS =====
        this.WORLD_W = 800;
        this.WORLD_H = 600;

        // ===== PHYSICS =====
        this.ground = this.add.rectangle(400, 560, 800, 80, 0x888888);
        this.physics.add.existing(this.ground);
        this.ground.body.setImmovable(true);

        // ===== ITEMS =====
        this.itemDrops = [];
        this.ITEM_TTL_MS = null; // items stay forever
        this.ITEM_FLOAT_AMPLITUDE = 4;
        this.ITEM_FLOAT_SPEED = 0.0025;

        // catalog
        this.itemsCatalog = this.buildItemsCatalog();

        // ===== WEAPON STATS (integers only) =====
        this.PISTOL_DAMAGE = 2;
        this.SMG_DAMAGE = 1;
        this.SMG_MAG_SIZE = 30;
        this.SMG_RELOAD_MS = 1000; // 1s

        // Shotgun stats
        this.SHOTGUN_DAMAGE = 1;       // <= pistol
        this.SHOTGUN_MAG_SIZE = 6;
        this.SHOTGUN_RELOAD_MS = 500;  // 0.5s

        // ===== PLAYERS =====
        this.setupPlayers();

        // ===== BATS =====
        this.bats = [];
        this.deadBats = [];
        this.nextBatWaveTime = 10;
        this.lastWaveTime = -100;

        // ===== PENTAGRAM (shared) =====
        this.pentagramZone = new Phaser.Geom.Rectangle(382, 546, 426 - 382, 600 - 546);
        this.pentagramSouls = 0;
        this.pentagramCost = 20;
        this.pentagramLastPromptPlayerNum = 0;

        // visual marker
        this.pentagramGraphics = this.make.graphics({ x: 0, y: 0, add: true });
        this.pentagramGraphics.setDepth(20);
        this.drawPentagramMarker();

        // ===== GRAPHICS (WORLD) =====
        this.projectiles = [];

        // OLD single-layer trail (kept, but now we render trails on 2 layers below each player)
        this.trailGraphics = this.make.graphics({ x: 0, y: 0, add: true });

        // NEW: per-player bullet layers (just below each player)
        this.p1TrailGraphics = this.make.graphics({ x: 0, y: 0, add: true });
        this.p2TrailGraphics = this.make.graphics({ x: 0, y: 0, add: true });

        // ===== UI =====
        this.healthBarGraphics = this.make.graphics({ x: 0, y: 0, add: true });

        // Reuse revive prompt UI for pentagram prompts too
        this.revivePromptText = this.add.text(0, 0, '', { fontSize: '24px', fill: '#ffffff', fontStyle: 'bold' });
        this.reviveRingGraphics = this.make.graphics({ x: 0, y: 0, add: true });

        // ===== SHADER LAYER =====
        this.shaderSprite = this.add.sprite(400, 300, 'shaderlayer');
        this.shaderSprite.setDepth(900);

        if (!this.anims.exists('shaderAnim')) {
            this.anims.create({
                key: 'shaderAnim',
                frames: [
                    { key: 'shaderlayer' },
                    { key: 'shaderlayer1' },
                    { key: 'shaderlayer2' },
                    { key: 'shaderlayer3' },
                    { key: 'shaderlayer4' }
                ],
                frameRate: 12,
                repeat: -1,
                yoyo: true
            });
        }
        this.shaderSprite.play('shaderAnim');

        // ===== DEPTHS =====
        this.MOB_DEPTH = 850;
        this.MOB_OUTLINE_DEPTH = 950;
        this.MOB_PEACH_OUTLINE_DEPTH = 949;
        this.ITEM_DEPTH = 860;

        this.SOUL_DEPTH = 910;
        this.SOUL_TRAIL_DEPTH = 909;

        // weapon outline above shader
        this.WEAPON_OUTLINE_DEPTH = 920;

        // Ensure players have depth so trails can be set below them.
        // (If you already set depths elsewhere, this is still safe.)
        if (this.player1 && this.player1.setDepth) this.player1.setDepth(100);
        if (this.player2 && this.player2.setDepth) this.player2.setDepth(100);

        // Trails below each player (each player's bullets under THEM)
        this.p1TrailGraphics.setDepth(this.player1.depth - 1);
        this.p2TrailGraphics.setDepth(this.player2.depth - 1);

        // Keep old trail graphics but put it behind so it won't cover new trails
        this.trailGraphics.setDepth(0);

        // ===== SOUL TRAIL GRAPHICS =====
        this.soulTrailGraphics = this.make.graphics({ x: 0, y: 0, add: true });
        this.soulTrailGraphics.setDepth(this.SOUL_TRAIL_DEPTH);
        this.soulTrailStreaks = [];

        // ===== BAT ANIMS =====
        if (this.anims.exists('batFlap')) this.anims.remove('batFlap');
        if (this.anims.exists('batDeath')) this.anims.remove('batDeath');

        const flapFrames = [];
        for (let frame = 0; frame < 16; frame++) {
            if (frame % 4 === 0) continue;
            flapFrames.push({ key: 'bat', frame });
        }

        this.anims.create({
            key: 'batFlap',
            frames: flapFrames,
            frameRate: 16,
            repeat: -1
        });

        this.anims.create({
            key: 'batDeath',
            frames: [
                { key: 'bat', frame: 0 },
                { key: 'bat', frame: 4 },
                { key: 'bat', frame: 8 },
                { key: 'bat', frame: 12 }
            ],
            frameRate: 10,
            repeat: -1
        });

        // ===== KEYBOARD =====
        this.keys = this.input.keyboard.createCursorKeys();
        this.keys.A = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
        this.keys.D = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
        this.keys.S = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S);
        this.keys.W = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W);
        this.keys.G = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.G); // P1 punch
        this.keys.H = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.H); // P1 shoot
        this.keys.J = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.J); // P1 secondary
        this.keys.NUMPAD_0 = this.input.keyboard.addKey(96); // P2 punch
        this.keys.NUMPAD_1 = this.input.keyboard.addKey(97); // P2 shoot
        this.keys.NUMPAD_2 = this.input.keyboard.addKey(98); // P2 secondary

        // Pause key
        this.keys.ESC = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ESC);

        // Pause overlay UI
        this.isPaused = false;
        this.pauseOverlay = this.add.rectangle(400, 300, 800, 600, 0x000000, 0.5);
        this.pauseOverlay.setDepth(5000);
        this.pauseOverlay.setVisible(false);

        this.pauseText = this.add.text(400, 300, 'PAUSED', {
            fontSize: '64px',
            fill: '#ffffff',
            fontStyle: 'bold'
        }).setOrigin(0.5);
        this.pauseText.setDepth(5001);
        this.pauseText.setVisible(false);

        // ===== UI TEXT =====
        this.healthText1 = this.add.text(10, 10, 'P1 HP: 100/100', { fontSize: '16px', fill: '#0f0' });
        this.scoreText1 = this.add.text(10, 30, 'P1 Score: 0', { fontSize: '16px', fill: '#fff' });

        this.healthText2 = this.add.text(790, 10, 'P2 HP: 100/100', { fontSize: '16px', fill: '#0f0' }).setOrigin(1, 0);
        this.scoreText2 = this.add.text(790, 30, 'P2 Score: 0', { fontSize: '16px', fill: '#fff' }).setOrigin(1, 0);

        this.timerText = this.add.text(400, 10, '00:00', { fontSize: '24px', fill: '#0ff', fontStyle: 'bold' }).setOrigin(0.5, 0);

        const UI_DEPTH = 1000;
        this.healthBarGraphics.setDepth(UI_DEPTH);

        this.revivePromptText.setDepth(2000);
        this.reviveRingGraphics.setDepth(2000);

        this.healthText1.setDepth(UI_DEPTH);
        this.scoreText1.setDepth(UI_DEPTH);
        this.healthText2.setDepth(UI_DEPTH);
        this.scoreText2.setDepth(UI_DEPTH);
        this.timerText.setDepth(UI_DEPTH);

        // Default loadout
        this.player1.weaponId = 'pistol';
        this.player2.weaponId = 'pistol';
        this.player1.secondaryId = null;
        this.player2.secondaryId = null;

        // Drop an SMG at start for test
        this.spawnItemDrop('smg', 360, 520);
        this.spawnItemDrop('shotgun', 440, 520);

        // Held weapon sprites (texture will be swapped based on equipped weapon)
        this.player1.heldWeaponSprite = this.add.sprite(this.player1.x, this.player1.y, 'smg');
        this.player1.heldWeaponSprite.setScale(0.45);
        this.player1.heldWeaponSprite.setDepth(UI_DEPTH - 1);
        this.player1.heldWeaponSprite.setVisible(false);

        this.player2.heldWeaponSprite = this.add.sprite(this.player2.x, this.player2.y, 'smg');
        this.player2.heldWeaponSprite.setScale(0.45);
        this.player2.heldWeaponSprite.setDepth(UI_DEPTH - 1);
        this.player2.heldWeaponSprite.setVisible(false);

        // Requested held weapon offsets:
        // - normal hold: x20 y0 (relative to avatar)
        // - aim-up uses x0 y20 rotation 90° (handled in updateHeldWeapons while shootingUp)
        this.HELD_WEAPON_OFF_X = 20;
        this.HELD_WEAPON_OFF_Y = 0;
        this.HELD_WEAPON_UP_OFF_X = 0;
        this.HELD_WEAPON_UP_OFF_Y = 20;
    }

    togglePause() {
        this.isPaused = !this.isPaused;

        this.pauseOverlay.setVisible(this.isPaused);
        this.pauseText.setVisible(this.isPaused);

        if (this.isPaused) {
            this.physics.world.pause();
            this.anims.pauseAll();
            this.sound.pauseAll();
        } else {
            this.physics.world.resume();
            this.anims.resumeAll();
            this.sound.resumeAll();
        }
    }

    // NEW: up-shoot uses P1jumping/P2jumping (texture set in updatePlayer),
    // and weapon pose aims upward when shootingUp is true.
updateHeldWeapons() {
    const placeHeld = (player, held) => {
        if (!player || !held) return;

        const isSmgEquipped = player.weaponId === 'smg';
        held.setVisible(isSmgEquipped && !player.dead);

        if (!isSmgEquipped || player.dead) return;

        const dir = player.facingRight ? 1 : -1;

        // Default (side) offsets
        let offX = this.HELD_WEAPON_OFF_X * dir; // e.g. 10 * dir
        let offY = this.HELD_WEAPON_OFF_Y;       // e.g. 0

        if (player.shootingUp) {
            // Put it above the player when aiming up
            // (tweak these if you want it higher/lower)
            offX = 0;
            offY = -20;

            held.setRotation(-Math.PI / 2);

            // no flip when aiming straight up
            held.setFlipX(false);

            // optional: ensure it draws in front of the player
            held.setDepth(1001);
        } else {
            held.setRotation(0);
            held.setFlipX(!player.facingRight);

            // restore normal depth
            held.setDepth(999);
        }

        held.x = player.x + offX;
        held.y = player.y + offY;
    };

    placeHeld(this.player1, this.player1.heldWeaponSprite);
    placeHeld(this.player2, this.player2.heldWeaponSprite);
}

    // ---------------------------
    // Items / Pentagram utilities
    // ---------------------------

    buildItemsCatalog() {
        return {
            // Primary weapons
            smg: { id: 'smg', kind: 'primary', tier: 1, spriteKey: 'smg' },
            shotgun: { id: 'shotgun', kind: 'primary', tier: 1, spriteKey: 'shotgun' },
            crossbow: { id: 'crossbow', kind: 'primary', tier: 1, spriteKey: 'cbow' },

            // Secondary
            barrierScroll: { id: 'barrierScroll', kind: 'secondary', tier: 1, spriteKey: 'bscroll', cooldownMs: 20000, durationMs: 5000 },

            // Consumables
            enchantedBook: { id: 'enchantedBook', kind: 'consumable', tier: 1, spriteKey: 'ebook' },
            batWings: { id: 'batWings', kind: 'consumable', tier: 1, spriteKey: 'bwings' }
        };
    }

    // Static bright white outline for dropped primary weapons
    createWeaponDropOutline(drop) {
        const offsets = [
            { x: -2, y: 0 },
            { x: 2, y: 0 },
            { x: 0, y: -2 },
            { x: 0, y: 2 }
        ];

        drop._outlineParts = offsets.map(off => {
            const s = this.add.sprite(drop.x + off.x, drop.y + off.y, drop.texture.key, drop.frame.name);
            s.setTint(0xffffff);
            s.setAlpha(1);
            s.setScale(drop.scaleX, drop.scaleY);
            s.setDepth(this.WEAPON_OUTLINE_DEPTH);
            return s;
        });
    }

    syncWeaponDropOutline(drop) {
        if (!drop || !drop._outlineParts) return;

        const offsets = [
            { x: -2, y: 0 },
            { x: 2, y: 0 },
            { x: 0, y: -2 },
            { x: 0, y: 2 }
        ];

        for (let i = 0; i < drop._outlineParts.length; i++) {
            const s = drop._outlineParts[i];
            if (!s || s.destroyed) continue;
            s.x = drop.x + offsets[i].x;
            s.y = drop.y + offsets[i].y;
            s.setTexture(drop.texture.key, drop.frame.name);
            s.setVisible(drop.visible);
            s.setScale(drop.scaleX, drop.scaleY);
        }
    }

    destroyWeaponDropOutline(drop) {
        if (!drop || !drop._outlineParts) return;
        for (const s of drop._outlineParts) {
            if (s && !s.destroyed) s.destroy();
        }
        drop._outlineParts = null;
    }

    drawPentagramMarker() {
        const g = this.pentagramGraphics;
        g.clear();

        g.lineStyle(2, 0xff0000, 0.35);
        g.strokeRectShape(this.pentagramZone);

        const cx = this.pentagramZone.centerX;
        const cy = this.pentagramZone.centerY - 8;

        g.lineStyle(2, 0xff0000, 0.65);
        const rOuter = 24;
        const pts = [];
        for (let i = 0; i < 5; i++) {
            const a = -Math.PI / 2 + i * (Math.PI * 2 / 5);
            pts.push({ x: cx + Math.cos(a) * rOuter, y: cy + Math.sin(a) * rOuter });
        }
        const order = [0, 2, 4, 1, 3, 0];
        g.beginPath();
        g.moveTo(pts[order[0]].x, pts[order[0]].y);
        for (let i = 1; i < order.length; i++) g.lineTo(pts[order[i]].x, pts[order[i]].y);
        g.strokePath();
    }

    // ---------------------------
    // Souls
    // ---------------------------
    addSoulTrailStreak(x1, y1, x2, y2) {
        this.soulTrailStreaks.push({ x1, y1, x2, y2, life: 0, ttl: 160 });
    }

    updateSoulTrail(dtMs) {
        this.soulTrailGraphics.clear();

        for (let i = this.soulTrailStreaks.length - 1; i >= 0; i--) {
            const s = this.soulTrailStreaks[i];
            s.life += dtMs;

            if (s.life >= s.ttl) {
                this.soulTrailStreaks.splice(i, 1);
                continue;
            }

            const a = 1 - (s.life / s.ttl);

            this.soulTrailGraphics.lineStyle(4, 0xff0000, 0.12 * a);
            this.soulTrailGraphics.lineBetween(s.x1, s.y1, s.x2, s.y2);

            this.soulTrailGraphics.lineStyle(2, 0xff0000, 0.35 * a);
            this.soulTrailGraphics.lineBetween(s.x1, s.y1, s.x2, s.y2);
        }
    }

    addSoulsToPentagram(value, fromX, fromY) {
        this.pentagramSouls += value;

        const cx = this.pentagramZone.centerX;
        const cy = this.pentagramZone.centerY;

        const wisp = this.add.circle(fromX, fromY, 3, 0xffffff, 1);
        wisp.setDepth(this.SOUL_DEPTH);

        let lastX = fromX;
        let lastY = fromY;

        this.tweens.add({
            targets: wisp,
            x: cx,
            y: cy,
            duration: 380,
            ease: 'Quad.easeIn',
            onUpdate: () => {
                this.addSoulTrailStreak(lastX, lastY, wisp.x, wisp.y);
                lastX = wisp.x;
                lastY = wisp.y;
            },
            onComplete: () => wisp.destroy()
        });
    }

    canUsePentagram() {
        return this.pentagramSouls >= this.pentagramCost;
    }

    rollPentagramItems(count = 2) {
        const ids = Object.keys(this.itemsCatalog);
        const out = [];
        for (let i = 0; i < count; i++) {
            out.push(ids[Phaser.Math.Between(0, ids.length - 1)]);
        }
        return out;
    }

    enableItemPhysicsForPentagram(drop, spitVX) {
        if (!drop) return;

        this.physics.add.existing(drop);

        drop.body.setAllowGravity(true);
        drop.body.setGravityY(400);
        drop.body.setCollideWorldBounds(true);
        drop.body.setBounce(0.15, 0.25);
        drop.body.setDragX(2500);

        drop.body.setVelocity(spitVX, -240);
        drop.hasLanded = false;

        drop._groundCollider = this.physics.add.collider(drop, this.ground, () => {
            if (drop.hasLanded) return;

            drop.hasLanded = true;

            drop.body.setVelocity(0, 0);
            drop.body.setAcceleration(0, 0);
            drop.body.setAllowGravity(false);
            drop.body.moves = false;

            drop.baseY = drop.y;

            if (drop._groundCollider) {
                drop._groundCollider.destroy();
                drop._groundCollider = null;
            }
        });
    }

    // Normal item drops: hover immediately and never slide (no physics body)
    spawnItemDrop(itemId, x, y) {
        const def = this.itemsCatalog[itemId];
        if (!def) return null;

        const drop = this.add.sprite(x, y, def.spriteKey);
        drop.setScale(1.0);
        drop.setDepth(this.ITEM_DEPTH);

        drop.itemId = itemId;
        drop.kind = def.kind;
        drop.spawnTime = this.time.now;
        drop.ttlMs = this.ITEM_TTL_MS;

        drop.hasLanded = true;
        drop.baseY = y;

        drop._groundCollider = null;

        // outline for primary weapons only
        drop._outlineParts = null;
        if (def.kind === 'primary') {
            this.createWeaponDropOutline(drop);
        }

        this.itemDrops.push(drop);
        return drop;
    }

    despawnItemDropAtIndex(i) {
        const drop = this.itemDrops[i];
        if (!drop) {
            this.itemDrops.splice(i, 1);
            return;
        }

        if (drop._groundCollider) {
            drop._groundCollider.destroy();
            drop._groundCollider = null;
        }

        this.destroyWeaponDropOutline(drop);

        drop.destroy();
        this.itemDrops.splice(i, 1);
    }

    tryPickupItem(player, dropIndex) {
        const drop = this.itemDrops[dropIndex];
        if (!drop || drop.destroyed) return;

        const def = this.itemsCatalog[drop.itemId];
        if (!def) return;

        if (def.kind === 'primary') {
            const old = player.weaponId || 'pistol';
            if (old !== 'pistol') {
                this.spawnItemDrop(old, player.x, player.y);
            }

            player.weaponId = def.id;

            if (def.id === 'smg') {
                player.smgBullets = this.SMG_MAG_SIZE;
                player.smgReloadMs = 0;
                player._smgReloadPlaying = false;
            }

            if (def.id === 'shotgun') {
                player.shotgunBullets = this.SHOTGUN_MAG_SIZE;
                player.shotgunReloadMs = 0;
                player._shotgunReloadPlaying = false;
            }

            this.despawnItemDropAtIndex(dropIndex);
            return;
        }

        if (def.kind === 'secondary') {
            const old = player.secondaryId;
            if (old) {
                this.spawnItemDrop(old, player.x, player.y);
            }
            player.secondaryId = def.id;
            player.secondaryCooldownMs = 0;

            this.despawnItemDropAtIndex(dropIndex);
            return;
        }

        if (def.kind === 'consumable') {
            player.score += 5;
            this.despawnItemDropAtIndex(dropIndex);
            return;
        }
    }

    updateItemDrops() {
        const t = this.time.now;

        for (let i = this.itemDrops.length - 1; i >= 0; i--) {
            const drop = this.itemDrops[i];
            if (!drop || drop.destroyed) {
                this.itemDrops.splice(i, 1);
                continue;
            }

            if (drop.hasLanded) {
                const dt = t - drop.spawnTime;
                drop.y = drop.baseY + Math.sin(dt * this.ITEM_FLOAT_SPEED) * this.ITEM_FLOAT_AMPLITUDE;
            }

            this.syncWeaponDropOutline(drop);
        }
    }

    showPentagramPunchPromptForPlayer(player) {
        const keyLabel = player.playerNum === 1 ? 'G' : '0';

        this.revivePromptText.setColor('#ff0000');
        this.revivePromptText.setText(keyLabel);

        const x = this.pentagramZone.centerX - 6;
        const y = this.pentagramZone.y - 32;
        this.revivePromptText.setPosition(x, y);

        this.reviveRingGraphics.clear();
    }

    clearPentagramPrompt() {
        this.revivePromptText.setColor('#ffffff');
    }

    // ---------------------------
    // Damage cooldown + blink + white flash on hit
    // ---------------------------
    flashPlayerWhite(player, flashMs = 80) {
        if (!player || player.dead) return;

        if (player.flashEvent) {
            player.flashEvent.remove(false);
            player.flashEvent = null;
        }

        player.setTint(0xffffff);

        player.flashEvent = this.time.delayedCall(flashMs, () => {
            if (!player || player.dead) return;
            player.clearTint();
            player.flashEvent = null;
        });
    }

    startDamageCooldown(player, durationMs = 1500) {
        if (!player || player.dead) return;
        if (player.damageCooldownMs > 0) return;

        this.flashPlayerWhite(player, 80);

        player.damageCooldownMs = durationMs;

        if (player.blinkEvent) {
            player.blinkEvent.remove(false);
            player.blinkEvent = null;
        }

        this.time.delayedCall(80, () => {
            if (!player || player.dead) return;
            if (player.damageCooldownMs <= 0) return;

            player.blinkEvent = this.time.addEvent({
                delay: 100,
                loop: true,
                callback: () => {
                    if (!player || player.dead) return;
                    if (player.damageCooldownMs <= 0) return;
                    player.setVisible(!player.visible);
                }
            });
        });
    }

    updateDamageCooldown(player, dtMs) {
        if (!player) return;

        if (player.damageCooldownMs > 0) {
            player.damageCooldownMs -= dtMs;

            if (player.damageCooldownMs <= 0) {
                player.damageCooldownMs = 0;

                if (player.blinkEvent) {
                    player.blinkEvent.remove(false);
                    player.blinkEvent = null;
                }

                player.setVisible(true);
                player.clearTint();

                if (player.flashEvent) {
                    player.flashEvent.remove(false);
                    player.flashEvent = null;
                }
            }
        }
    }

    // ---------------------------
    // Revive ring UI
    // ---------------------------
    drawReviveRing(x, y, progress01) {
        const radius = 18;
        const thickness = 4;
        const p = Phaser.Math.Clamp(progress01, 0, 1);

        this.reviveRingGraphics.clear();

        // background ring
        this.reviveRingGraphics.lineStyle(thickness, 0x222222, 0.9);
        this.reviveRingGraphics.beginPath();
        this.reviveRingGraphics.arc(x, y, radius, 0, Phaser.Math.PI2, false);
        this.reviveRingGraphics.strokePath();

        // progress ring
        this.reviveRingGraphics.lineStyle(thickness, 0xffff00, 1);
        this.reviveRingGraphics.beginPath();

        const start = -Math.PI / 2;
        const end = start + Phaser.Math.PI2 * p;

        this.reviveRingGraphics.arc(x, y, radius, start, end, false);
        this.reviveRingGraphics.strokePath();
    }

    finishRevive(player) {
        player.health = 25;
        player.dead = false;
        player.reviving = false;
        player.reviveHoldMs = 0;

        player.punchTimer = 0;
        player.punchActive = false;
        player.isAttacking = false;

        player.setRotation(0);
        player.setAlpha(1);
        player.setVisible(true);

        // clear any bat damage bookkeeping
        player.damagedBats.clear();
        this.clearBatsDamagedFlagForPlayer(player.playerNum);

        // stop invuln blinking
        if (player.blinkEvent) {
            player.blinkEvent.remove(false);
            player.blinkEvent = null;
        }

        // clear flash too
        if (player.flashEvent) {
            player.flashEvent.remove(false);
            player.flashEvent = null;
        }
        player.clearTint();

        player.damageCooldownMs = 0;
    }

    // ---------------------------
    // Bat cleanup helper
    // ---------------------------
    removeBatAtIndex(i) {
        const bat = this.bats[i];
        if (!bat) {
            this.bats.splice(i, 1);
            return;
        }

        // destroy outlines + mask
        this.destroyMobTextureOutline(bat);
        bat.destroy();
        this.bats.splice(i, 1);
    }

    // Strict A OOB: kill if ANY part of Arcade body leaves 800x600.
    isBatOutOfBoundsStrictA(bat) {
        if (!bat || bat.destroyed) return true;
        if (!bat.body) return true;

        return (
            bat.body.left < 0 ||
            bat.body.right > 800 ||
            bat.body.top < 0 ||
            bat.body.bottom > 600
        );
    }

    // === OUTLINE WITH SILHOUETTE CUTOUT ===
    attachMobTextureOutline(sprite, opts = {}) {
        const peachColor = 0xFFC9B6;
        const blackColor = 0x000000;

        const peachAlpha = opts.peachAlpha ?? 0.41;
        const blackAlpha = opts.blackAlpha ?? 0.52;

        const peachRadius = opts.peachRadius ?? 1;
        const blackRadius = opts.blackRadius ?? 1;

        const peachScale = opts.peachScale ?? 1.03;
        const blackScale = opts.blackScale ?? 1.00;

        sprite.outlinePeachParts = [];
        sprite.outlineBlackParts = [];

        sprite.outlineMaskSprite = this.add.sprite(sprite.x, sprite.y, sprite.texture.key, sprite.frame.name);
        sprite.outlineMaskSprite.setVisible(false);
        sprite.outlineMaskSprite.setScale(sprite.scaleX, sprite.scaleY);
        sprite.outlineMaskSprite.setFlipX(sprite.flipX);

        sprite.outlineMask = sprite.outlineMaskSprite.createBitmapMask();
        sprite.outlineMask.invertAlpha = true;

        const peachOffsets = [
            { x: -peachRadius, y: 0 },
            { x: peachRadius, y: 0 },
            { x: 0, y: -peachRadius },
            { x: 0, y: peachRadius },
            { x: -peachRadius, y: -peachRadius },
            { x: peachRadius, y: -peachRadius },
            { x: -peachRadius, y: peachRadius },
            { x: peachRadius, y: peachRadius }
        ];

        for (const off of peachOffsets) {
            const s = this.add.sprite(sprite.x + off.x, sprite.y + off.y, sprite.texture.key, sprite.frame.name);
            s.setDepth(this.MOB_PEACH_OUTLINE_DEPTH);
            s.setTint(peachColor);
            s.setAlpha(peachAlpha);
            s.setScale(sprite.scaleX * peachScale, sprite.scaleY * peachScale);
            s.setFlipX(sprite.flipX);

            s.setMask(sprite.outlineMask);
            sprite.outlinePeachParts.push(s);
        }

        const blackOffsets = [
            { x: -blackRadius, y: 0 },
            { x: blackRadius, y: 0 },
            { x: 0, y: -blackRadius },
            { x: 0, y: blackRadius }
        ];

        for (const off of blackOffsets) {
            const s = this.add.sprite(sprite.x + off.x, sprite.y + off.y, sprite.texture.key, sprite.frame.name);
            s.setDepth(this.MOB_OUTLINE_DEPTH);
            s.setTint(blackColor);
            s.setAlpha(blackAlpha);
            s.setScale(sprite.scaleX * blackScale, sprite.scaleY * blackScale);
            s.setFlipX(sprite.flipX);

            s.setMask(sprite.outlineMask);
            sprite.outlineBlackParts.push(s);
        }
    }

    syncMobTextureOutline(sprite, opts = {}) {
        const peachRadius = opts.peachRadius ?? 1;
        const blackRadius = opts.blackRadius ?? 1;
        const peachScale = opts.peachScale ?? 1.03;

        if (sprite.outlineMaskSprite) {
            sprite.outlineMaskSprite.x = sprite.x;
            sprite.outlineMaskSprite.y = sprite.y;
            sprite.outlineMaskSprite.setFrame(sprite.frame.name);
            sprite.outlineMaskSprite.setFlipX(sprite.flipX);
            sprite.outlineMaskSprite.setScale(sprite.scaleX, sprite.scaleY);
        }

        if (sprite.outlinePeachParts && sprite.outlinePeachParts.length > 0) {
            const peachOffsets = [
                { x: -peachRadius, y: 0 },
                { x: peachRadius, y: 0 },
                { x: 0, y: -peachRadius },
                { x: 0, y: peachRadius },
                { x: -peachRadius, y: -peachRadius },
                { x: peachRadius, y: -peachRadius },
                { x: -peachRadius, y: peachRadius },
                { x: peachRadius, y: peachRadius }
            ];

            for (let i = 0; i < sprite.outlinePeachParts.length; i++) {
                const part = sprite.outlinePeachParts[i];
                const off = peachOffsets[i];
                part.x = sprite.x + off.x;
                part.y = sprite.y + off.y;
                part.setVisible(sprite.visible);
                part.setFrame(sprite.frame.name);
                part.setFlipX(sprite.flipX);
                part.setDepth(this.MOB_PEACH_OUTLINE_DEPTH);
                part.setScale(sprite.scaleX * peachScale, sprite.scaleY * peachScale);
            }
        }

        if (sprite.outlineBlackParts && sprite.outlineBlackParts.length > 0) {
            const blackOffsets = [
                { x: -blackRadius, y: 0 },
                { x: blackRadius, y: 0 },
                { x: 0, y: -blackRadius },
                { x: 0, y: blackRadius }
            ];

            for (let i = 0; i < sprite.outlineBlackParts.length; i++) {
                const part = sprite.outlineBlackParts[i];
                const off = blackOffsets[i];
                part.x = sprite.x + off.x;
                part.y = sprite.y + off.y;
                part.setVisible(sprite.visible);
                part.setFrame(sprite.frame.name);
                part.setFlipX(sprite.flipX);
                part.setDepth(this.MOB_OUTLINE_DEPTH);
                part.setScale(sprite.scaleX, sprite.scaleY);
            }
        }
    }

    destroyMobTextureOutline(sprite) {
        if (sprite.outlinePeachParts) {
            for (const p of sprite.outlinePeachParts) p.destroy();
            sprite.outlinePeachParts = null;
        }
        if (sprite.outlineBlackParts) {
            for (const p of sprite.outlineBlackParts) p.destroy();
            sprite.outlineBlackParts = null;
        }

        if (sprite.outlineMaskSprite) {
            sprite.outlineMaskSprite.destroy();
            sprite.outlineMaskSprite = null;
        }
        sprite.outlineMask = null;
    }

    killPlayer(player) {
        const direction = Math.random() > 0.5 ? 1 : -1;

        // Knockback but KEEP gravity so they fall onto the ground
        player.body.setVelocity(direction * 100, -150);

        // prevent sliding
        if (player.body && player.body.setDragX) player.body.setDragX(1200);

        player.dead = true;
        player.deathTime = 0;

        player.body.setAllowGravity(true);
        player.body.setAcceleration(0, 0);

        const texPrefix = `P${player.playerNum}`;
        player.setTexture(`${texPrefix}downed`);
        player.lastAnimTextureKey = `${texPrefix}downed`;
        player.setRotation(0);
        player.setFlipX(false);

        player.punchTimer = 0;
        player.punchActive = false;
        player.isAttacking = false;

        // stop blinking/invuln
        if (player.blinkEvent) {
            player.blinkEvent.remove(false);
            player.blinkEvent = null;
        }

        // stop flash too
        if (player.flashEvent) {
            player.flashEvent.remove(false);
            player.flashEvent = null;
        }
        player.clearTint();

        player.setVisible(true);
        player.damageCooldownMs = 0;

        // cancel revive progress if any
        player.reviving = false;
        player.reviveHoldMs = 0;
    }

    setupPlayers() {
        this.player1 = this.add.sprite(105, 480, 'P1idle');
        this.player1.setScale(0.5);
        this.physics.add.existing(this.player1);
        this.player1.body.setCollideWorldBounds(true);

        // movement feel
        if (this.player1.body && this.player1.body.setDragX) this.player1.body.setDragX(1200);

        this.player1.health = 100;
        this.player1.maxHealth = 100;
        this.player1.score = 0;
        this.player1.playerNum = 1;
        this.player1.facingRight = true;
        this.player1.walkFrame = 0;
        this.player1.walkTimer = 0;
        this.player1.wKeyPressed = false;
        this.player1.lastWalkFrame = -1;
        this.player1.isAttacking = false;
        this.player1.shootCooldown = 0;
        this.player1.shootKeyPressed = false;
        this.player1.punchKeyPressed = false;
        this.player1.jumpsRemaining = 1;
        this.player1.fallingThrough = false;
        this.player1.punchFrame = 0;
        this.player1.shootingUp = false;
        this.player1.punchTimer = 0;
        this.player1.punchActive = false;
        this.player1.damagedBats = new Set();
        this.player1.dead = false;
        this.player1.deathTime = 0;
        this.player1.reviving = false;
        this.player1.reviveProgress = 0;

        // damage invuln
        this.player1.damageCooldownMs = 0;
        this.player1.blinkEvent = null;

        // flash bookkeeping
        this.player1.flashEvent = null;

        // revive hold
        this.player1.reviveHoldMs = 0;
        this.player1.reviveHoldRequiredMs = 1500;

        // SMG state
        this.player1.smgBullets = this.SMG_MAG_SIZE;
        this.player1.smgReloadMs = 0;
        this.player1._smgReloadPlaying = false;

        // Shotgun state
        this.player1.shotgunBullets = this.SHOTGUN_MAG_SIZE;
        this.player1.shotgunReloadMs = 0;
        this.player1._shotgunReloadPlaying = false;

        // texture spam prevention
        this.player1.shootHeld = false;
        this.player1.aimingUp = false;
        this.player1.lastAnimTextureKey = null;

        this.player2 = this.add.sprite(695, 480, 'P2idle');
        this.player2.setScale(0.5);
        this.physics.add.existing(this.player2);
        this.player2.body.setCollideWorldBounds(true);

        if (this.player2.body && this.player2.body.setDragX) this.player2.body.setDragX(1200);

        this.player2.health = 100;
        this.player2.maxHealth = 100;
        this.player2.score = 0;
        this.player2.playerNum = 2;
        this.player2.facingRight = false;
        this.player2.walkFrame = 0;
        this.player2.walkTimer = 0;
        this.player2.wKeyPressed = false;
        this.player2.lastWalkFrame = -1;
        this.player2.isAttacking = false;
        this.player2.shootCooldown = 0;
        this.player2.shootKeyPressed = false;
        this.player2.punchKeyPressed = false;
        this.player2.jumpsRemaining = 1;
        this.player2.fallingThrough = false;
        this.player2.punchFrame = 0;
        this.player2.shootingUp = false;
        this.player2.punchTimer = 0;
        this.player2.punchActive = false;
        this.player2.damagedBats = new Set();
        this.player2.dead = false;
        this.player2.deathTime = 0;
        this.player2.reviving = false;
        this.player2.reviveProgress = 0;

        // damage invuln
        this.player2.damageCooldownMs = 0;
        this.player2.blinkEvent = null;

        // flash bookkeeping
        this.player2.flashEvent = null;

        // revive hold
        this.player2.reviveHoldMs = 0;
        this.player2.reviveHoldRequiredMs = 1500;

        // SMG state
        this.player2.smgBullets = this.SMG_MAG_SIZE;
        this.player2.smgReloadMs = 0;
        this.player2._smgReloadPlaying = false;

        // Shotgun state
        this.player2.shotgunBullets = this.SHOTGUN_MAG_SIZE;
        this.player2.shotgunReloadMs = 0;
        this.player2._shotgunReloadPlaying = false;

        // texture spam prevention
        this.player2.shootHeld = false;
        this.player2.aimingUp = false;
        this.player2.lastAnimTextureKey = null;

        // secondary
        this.player1.secondaryCooldownMs = 0;
        this.player2.secondaryCooldownMs = 0;

        // ground colliders
        this.physics.add.collider(this.player1, this.ground, () => {
            if (this.player1.dead) this.player1.body.setVelocityX(0);
        });
        this.physics.add.collider(this.player2, this.ground, () => {
            if (this.player2.dead) this.player2.body.setVelocityX(0);
        });
    }

    isBatInPunchZone(player, bat) {
        const forwardDist = 34;
        const reachX = 48 * 0.8;
        const reachY = 24 * 0.8;

        const dir = player.facingRight ? 1 : -1;
        const centerX = player.x + dir * forwardDist;
        const centerY = player.y;

        const dx = Math.abs(bat.x - centerX);
        const dy = Math.abs(bat.y - centerY);

        if (dx > reachX / 2) return false;
        if (dy > reachY / 2) return false;

        if (dir === 1 && bat.x < player.x) return false;
        if (dir === -1 && bat.x > player.x) return false;

        return true;
    }

    isDropInPunchZone(player, drop) {
        const forwardDist = 34;
        const reachX = 56;
        const reachY = 28;

        const dir = player.facingRight ? 1 : -1;
        const centerX = player.x + dir * forwardDist;
        const centerY = player.y;

        const dx = Math.abs(drop.x - centerX);
        const dy = Math.abs(drop.y - centerY);

        if (dx > reachX / 2) return false;
        if (dy > reachY / 2) return false;

        if (dir === 1 && drop.x < player.x) return false;
        if (dir === -1 && drop.x > player.x) return false;

        return true;
    }

    clearBatsDamagedFlagForPlayer(playerNum) {
        for (const bat of this.bats) {
            if (bat && bat.damagedPlayers) bat.damagedPlayers.delete(playerNum);
        }
    }

    getRandomSpawnPoint() {
        const side = Phaser.Math.Between(0, 4);

        switch (side) {
            case 0:
                return { x: Phaser.Math.Between(-30, 50), y: Phaser.Math.Between(-30, 80) };
            case 1:
                return { x: Phaser.Math.Between(100, 250), y: Phaser.Math.Between(-30, 50) };
            case 2:
                return { x: Phaser.Math.Between(300, 500), y: Phaser.Math.Between(-30, 50) };
            case 3:
                return { x: Phaser.Math.Between(550, 700), y: Phaser.Math.Between(-30, 50) };
            case 4:
                return { x: Phaser.Math.Between(750, 830), y: Phaser.Math.Between(-30, 80) };
        }
    }

    spawnBatWave() {
        for (let i = 0; i < 30; i++) {
            this.time.delayedCall(i * 20, () => {
                const spawnPoint = this.getRandomSpawnPoint();

                const bat = this.add.sprite(spawnPoint.x, spawnPoint.y, 'bat', 1);
                bat.setScale(0.5);
                bat.setDepth(this.MOB_DEPTH);
                bat.anims.play('batFlap', true);

                this.attachMobTextureOutline(bat);

                this.physics.add.existing(bat);
                bat.body.setVelocity(0, 0);
                bat.body.setAllowGravity(false);
                bat.body.setGravity(0, 0);

                // body circle
                const r = 8;
                bat.body.setCircle(r);
                const bw = bat.displayWidth;
                const bh = bat.displayHeight;
                bat.body.setOffset((bw / 2) - r, (bh / 2) - r);

                bat.body.setCollideWorldBounds(false);
                bat.body.setBounce(0, 0);

                bat.health = 1;
                bat.damage = 5;
                bat.speed = 37.5;
                bat.velocityX = 0;
                bat.velocityY = 0;
                bat.batId = Math.random();
                bat.hasDealtDamage = false;
                bat.damagedPlayers = new Set();

                bat.targetPhase = 0;
                bat.targetPlayer = Math.random() > 0.5 ? this.player1 : this.player2;

                this.bats.push(bat);
            });
        }
    }

    killBat(bat) {
        if (!bat || bat.dead) return;

        // award souls immediately
        this.addSoulsToPentagram(1, bat.x, bat.y);

        bat.dead = true;
        bat.health = 0;

        if (bat.anims) bat.anims.play('batDeath', true);

        const direction = Math.random() > 0.5 ? 1 : -1;
        bat.velocityX = direction * 100;
        bat.velocityY = -150;

        if (bat.body) {
            bat.body.setVelocity(bat.velocityX, bat.velocityY);
            bat.body.setAllowGravity(true);
            bat.body.setGravity(0, 400);
            bat.body.setCollideWorldBounds(false);
        }

        bat.deathTime = 0;
        bat.blinkStartTime = 1.0;
        bat.blinkState = true;
        bat.blinkTimer = 0;
        bat.hasHitGround = false;

        this.deadBats.push(bat);
    }

    updateBats() {
        if (this.gameTime >= this.nextBatWaveTime && this.gameTime - this.lastWaveTime > 1) {
            this.spawnBatWave();
            this.lastWaveTime = this.gameTime;
            this.nextBatWaveTime += 20;
        }

        for (let i = this.bats.length - 1; i >= 0; i--) {
            const bat = this.bats[i];

            // If something already killed/destroyed it, clean up
            if (!bat || bat.dead || bat.destroyed) {
                if (bat) this.destroyMobTextureOutline(bat);
                this.bats.splice(i, 1);
                continue;
            }

            if (bat.targetPhase === 0) {
                const diveTarget = { x: bat.targetPlayer.x, y: bat.targetPlayer.y };

                let dx = diveTarget.x - bat.x;
                let dy = diveTarget.y - bat.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist > 0) {
                    dx /= dist;
                    dy /= dist;
                }

                bat.velocityX = dx * bat.speed;
                bat.velocityY = dy * bat.speed;
                bat.body.setVelocity(bat.velocityX, bat.velocityY);

                if (dist < 20) bat.targetPhase = 1;
            }
            else if (bat.targetPhase === 1) {
                if (bat.hasDealtDamage) {
                    bat.targetPhase = 2;
                } else {
                    const escapeTarget = bat.targetPlayer.x < 400
                        ? { x: -100, y: Phaser.Math.Between(100, 300) }
                        : { x: 900, y: Phaser.Math.Between(100, 300) };

                    let dx = escapeTarget.x - bat.x;
                    let dy = escapeTarget.y - bat.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist > 0) {
                        dx /= dist;
                        dy /= dist;
                    }

                    bat.velocityX = dx * bat.speed;
                    bat.velocityY = dy * bat.speed;
                    bat.body.setVelocity(bat.velocityX, bat.velocityY);
                }
            }
            else if (bat.targetPhase === 2) {
                const escapeTarget = { x: bat.x < 400 ? -100 : 900, y: Phaser.Math.Between(100, 300) };

                let dx = escapeTarget.x - bat.x;
                let dy = escapeTarget.y - bat.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist > 0) {
                    dx /= dist;
                    dy /= dist;
                }

                bat.velocityX = dx * bat.speed;
                bat.velocityY = dy * bat.speed;
                bat.body.setVelocity(bat.velocityX, bat.velocityY);
            }

            this.syncMobTextureOutline(bat);

            // out of bounds cleanup
            if (this.isBatOutOfBoundsStrictA(bat)) {
                this.removeBatAtIndex(i);
                continue;
            }

            // projectile hit (weapon damage applied)
            for (let j = this.projectiles.length - 1; j >= 0; j--) {
                const proj = this.projectiles[j];
                if (!proj.active) continue;

                const projDist = Phaser.Math.Distance.Between(bat.x, bat.y, proj.x, proj.y);
                if (projDist < 24) {
                    const dmg = Number.isInteger(proj.damage) ? proj.damage : 1;
                    bat.health -= dmg;

                    proj.active = false;
                    this.projectiles.splice(j, 1);

                    if (bat.health <= 0) {
                        if (proj.playerNum === 1) this.player1.score += 10;
                        else if (proj.playerNum === 2) this.player2.score += 10;

                        this.killBat(bat);
                        this.bats.splice(i, 1);
                        this.syncMobTextureOutline(bat);
                    }
                    break;
                }
            }

            // punch hit
            if (this.player1.punchActive && bat.health > 0 && !this.player1.dead) {
                if (this.isBatInPunchZone(this.player1, bat)) {
                    bat.health -= 1;
                    if (bat.health <= 0) {
                        this.player1.score += 10;
                        this.killBat(bat);
                        this.bats.splice(i, 1);
                        this.syncMobTextureOutline(bat);
                        continue;
                    }
                }
            }

            if (this.player2.punchActive && bat.health > 0 && !this.player2.dead) {
                if (this.isBatInPunchZone(this.player2, bat)) {
                    bat.health -= 1;
                    if (bat.health <= 0) {
                        this.player2.score += 10;
                        this.killBat(bat);
                        this.bats.splice(i, 1);
                        this.syncMobTextureOutline(bat);
                        continue;
                    }
                }
            }

            // contact damage with invuln
            if (!this.player1.dead && bat.health > 0 && !bat.damagedPlayers.has(1)) {
                if (this.player1.damageCooldownMs <= 0) {
                    const dist1 = Phaser.Math.Distance.Between(bat.x, bat.y, this.player1.x, this.player1.y);
                    if (dist1 < 30) {
                        this.player1.health -= bat.damage;
                        this.startDamageCooldown(this.player1, 1500);

                        bat.damagedPlayers.add(1);
                        bat.hasDealtDamage = true;
                        bat.targetPhase = 1;

                        if (this.player1.health <= 0) this.killPlayer(this.player1);
                    }
                }
            }

            if (!this.player2.dead && bat.health > 0 && !bat.damagedPlayers.has(2)) {
                if (this.player2.damageCooldownMs <= 0) {
                    const dist2 = Phaser.Math.Distance.Between(bat.x, bat.y, this.player2.x, this.player2.y);
                    if (dist2 < 30) {
                        this.player2.health -= bat.damage;
                        this.startDamageCooldown(this.player2, 1500);

                        bat.damagedPlayers.add(2);
                        bat.hasDealtDamage = true;
                        bat.targetPhase = 1;

                        if (this.player2.health <= 0) this.killPlayer(this.player2);
                    }
                }
            }
        }

        // dead bats cleanup
        for (let i = this.deadBats.length - 1; i >= 0; i--) {
            const bat = this.deadBats[i];
            if (!bat || bat.destroyed) {
                this.deadBats.splice(i, 1);
                continue;
            }

            if (this.isBatOutOfBoundsStrictA(bat)) {
                this.destroyMobTextureOutline(bat);
                bat.destroy();
                this.deadBats.splice(i, 1);
                continue;
            }

            bat.deathTime += 0.016;

            this.syncMobTextureOutline(bat);

            if (bat.y >= 520 && !bat.hasHitGround) {
                bat.y = 520;
                if (bat.body) bat.body.setVelocity(0, 0);
                bat.hasHitGround = true;

                if (bat.anims) bat.anims.stop();
                this.syncMobTextureOutline(bat);
            }

            if (bat.hasHitGround && bat.deathTime >= bat.blinkStartTime) {
                bat.blinkTimer += 0.016;
                if (bat.blinkTimer > 0.1) {
                    bat.blinkState = !bat.blinkState;
                    bat.blinkTimer = 0;
                    bat.setVisible(bat.blinkState);
                    this.syncMobTextureOutline(bat);
                }
            }

            if (bat.deathTime > 2.5) {
                this.destroyMobTextureOutline(bat);
                bat.destroy();
                this.deadBats.splice(i, 1);
            }
        }
    }

    drawHealthBar(player, x, y) {
        // Hide health bar while downed
        if (!player || player.dead) return;

        const barWidth = 40;
        const barHeight = 4;
        const healthPercent = Math.max(0, player.health / player.maxHealth);
        this.healthBarGraphics.fillStyle(0x333333, 1);
        this.healthBarGraphics.fillRect(x - barWidth / 2, y, barWidth, barHeight);
        this.healthBarGraphics.fillStyle(0x00ff00, 1);
        this.healthBarGraphics.fillRect(x - barWidth / 2, y, barWidth * healthPercent, barHeight);
    }

    formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }

    showGameOver() {
        this.sound.stopAll();
        this.physics.pause();

        const overlay = this.add.rectangle(400, 300, 800, 600, 0x000000, 0.8);
        overlay.setDepth(1000);

        this.add.text(400, 150, 'GAME OVER', {
            fontSize: '64px',
            fill: '#ff0000',
            fontStyle: 'bold'
        }).setOrigin(0.5).setDepth(1001);

        this.add.text(400, 250, `Time Survived: ${this.formatTime(Math.floor(this.gameTime))}`, {
            fontSize: '32px',
            fill: '#fff',
            fontStyle: 'bold'
        }).setOrigin(0.5).setDepth(1001);

        this.add.text(400, 320, `Player 1 Score: ${this.player1.score}`, {
            fontSize: '28px',
            fill: '#0f0',
            fontStyle: 'bold'
        }).setOrigin(0.5).setDepth(1001);

        this.add.text(400, 370, `Player 2 Score: ${this.player2.score}`, {
            fontSize: '28px',
            fill: '#0f0',
            fontStyle: 'bold'
        }).setOrigin(0.5).setDepth(1001);

        this.add.text(400, 440, `Total Score: ${this.player1.score + this.player2.score}`, {
            fontSize: '32px',
            fill: '#ffff00',
            fontStyle: 'bold'
        }).setOrigin(0.5).setDepth(1001);

        const menuButton = this.add.rectangle(400, 520, 200, 50, 0x00ff00).setDepth(1001).setInteractive();
        menuButton.on('pointerdown', () => {
            this.scene.start('MenuScene');
        });

        this.add.text(400, 520, 'MENU', {
            fontSize: '24px',
            fill: '#000',
            fontStyle: 'bold'
        }).setOrigin(0.5).setDepth(1002);
    }

    updatePlayer(player, leftKey, rightKey, jumpKey, fallKey, punchKey, shootKey) {
        const isGrounded = player.body.blocked.down;
        let movingThisFrame = false;

        const setPlayerTextureOnce = (texKey) => {
            if (player.lastAnimTextureKey !== texKey) {
                player.setTexture(texKey);
                player.lastAnimTextureKey = texKey;
            }
        };

        // movement speed
        const MOVE_SPEED = 220;

        if (leftKey.isDown) {
            player.body.setVelocityX(-MOVE_SPEED);
            player.facingRight = false;
            movingThisFrame = true;
        } else if (rightKey.isDown) {
            player.body.setVelocityX(MOVE_SPEED);
            player.facingRight = true;
            movingThisFrame = true;
        } else {
            player.body.setVelocityX(0);
        }

        if (fallKey.isDown && isGrounded) {
            player.fallingThrough = true;
            this.time.delayedCall(200, () => {
                player.fallingThrough = false;
            });
        }

        if (jumpKey.isDown) {
            if (!player.wKeyPressed) {
                if (isGrounded || player.jumpsRemaining > 0) {
                    player.body.setVelocityY(-300);
                    if (!isGrounded) player.jumpsRemaining -= 1;
                    player.wKeyPressed = true;
                    this.sound.play('jump');
                }
            }
        }
        if (!jumpKey.isDown) player.wKeyPressed = false;

        if (fallKey.isDown && !isGrounded) player.body.setAccelerationY(390);
        else player.body.setAccelerationY(0);

        // punch
        const isPunchKeyDown = punchKey.isDown;
        if (isPunchKeyDown && !player.punchKeyPressed) {
            this.sound.stopByKey('punch');
            this.sound.play('punch');

            player.punchFrame = (player.punchFrame + 1) % 2;
            player.punchTimer = 0.15;

            player.punchKeyPressed = true;
        }
        if (!isPunchKeyDown) player.punchKeyPressed = false;

        // shooting / aiming state
        const isShootKeyDown = shootKey.isDown;
        player.shootHeld = !!isShootKeyDown;

        // your controls: holding S / Down means "aim up"
        player.aimingUp = !!fallKey.isDown;

        const isSmg = player.weaponId === 'smg';
        const isShotgun = player.weaponId === 'shotgun';

        if (isSmg) {
            // reload timer
            if (player.smgReloadMs > 0) {
                player.smgReloadMs = Math.max(0, player.smgReloadMs - 16);
                if (player.smgReloadMs === 0) {
                    player.smgBullets = this.SMG_MAG_SIZE;
                    player._smgReloadPlaying = false;
                }
            }

            // automatic while holding shoot, respect mag + reload
            if (isShootKeyDown && player.shootCooldown <= 0 && player.smgReloadMs <= 0) {
                if (player.smgBullets <= 0) {
                    player.smgReloadMs = this.SMG_RELOAD_MS;
                    if (!player._smgReloadPlaying) {
                        player._smgReloadPlaying = true;
                        this.sound.play('smgreload');
                    }
                } else {
                    const shootingUp = player.aimingUp;
                    player.shootingUp = shootingUp;

                    this.shootProjectile(player, shootingUp);
                    this.sound.play('shoot');

                    player.shootCooldown = 4;
                    player.smgBullets -= 1;

                    if (player.smgBullets <= 0) {
                        player.smgReloadMs = this.SMG_RELOAD_MS;
                        if (!player._smgReloadPlaying) {
                            player._smgReloadPlaying = true;
                            this.sound.play('smgreload');
                        }
                    }
                }
            }
        } else if (isShotgun) {
            // shotgun is NOT hold to fire (press to fire)
            if (player.shotgunReloadMs > 0) {
                player.shotgunReloadMs = Math.max(0, player.shotgunReloadMs - 16);
                if (player.shotgunReloadMs === 0) {
                    player.shotgunBullets = this.SHOTGUN_MAG_SIZE;
                    player._shotgunReloadPlaying = false;
                }
            }

            if (isShootKeyDown && !player.shootKeyPressed) {
                if (player.shootCooldown <= 0 && player.shotgunReloadMs <= 0) {
                    if (player.shotgunBullets <= 0) {
                        player.shotgunReloadMs = this.SHOTGUN_RELOAD_MS;
                        if (!player._shotgunReloadPlaying) {
                            player._shotgunReloadPlaying = true;
                            this.sound.play('shotgun_reload');
                        }
                    } else {
                        const shootingUp = player.aimingUp;
                        player.shootingUp = shootingUp;

                        this.shootProjectile(player, shootingUp);
                        this.sound.play('shotgun_shot');

                        player.shootCooldown = 18;
                        player.shotgunBullets -= 1;

                        if (player.shotgunBullets <= 0) {
                            player.shotgunReloadMs = this.SHOTGUN_RELOAD_MS;
                            if (!player._shotgunReloadPlaying) {
                                player._shotgunReloadPlaying = true;
                                this.sound.play('shotgun_reload');
                            }
                        }
                    }
                }

                player.shootKeyPressed = true;
            }
            if (!isShootKeyDown) player.shootKeyPressed = false;
        } else {
            // pistol semi-auto
            if (isShootKeyDown && !player.shootKeyPressed) {
                if (player.shootCooldown <= 0) {
                    const shootingUp = player.aimingUp;
                    player.shootingUp = shootingUp;

                    this.shootProjectile(player, shootingUp);
                    this.sound.play('shoot');
                    player.shootCooldown = 15;
                }
                player.shootKeyPressed = true;
            }
            if (!isShootKeyDown) player.shootKeyPressed = false;
        }

        const texPrefix = `P${player.playerNum}`;

        // texture decision without spamming
        const punchingNow = player.punchTimer > 0;
        const shootingPose = player.shootHeld;

        if (punchingNow || shootingPose) {
            if (punchingNow) {
                setPlayerTextureOnce(`${texPrefix}punch`);
            } else if (isSmg && player.aimingUp) {
                // requested: SMG shooting up uses jumping texture
                setPlayerTextureOnce(`${texPrefix}jumping`);
            } else {
                setPlayerTextureOnce(`${texPrefix}shoot`);
            }
        } else if (!isGrounded) {
            player.walkFrame = 0;
            player.walkTimer = 0;
            player.lastWalkFrame = -1;
            setPlayerTextureOnce(player.body.velocity.y < 0 ? `${texPrefix}jumping` : `${texPrefix}moving`);
        } else if (movingThisFrame) {
            player.walkTimer += 1;
            if (player.walkTimer > 10) {
                player.walkFrame = (player.walkFrame + 1) % 2;
                player.walkTimer = 0;
            }
            if (player.walkFrame === 0 && player.lastWalkFrame !== 0) this.sound.play('walk');
            player.lastWalkFrame = player.walkFrame;
            setPlayerTextureOnce(player.walkFrame === 0 ? `${texPrefix}moving` : `${texPrefix}moving_1`);
        } else {
            setPlayerTextureOnce(`${texPrefix}stopmoving`);
            player.walkFrame = 0;
            player.walkTimer = 0;
            player.lastWalkFrame = -1;
        }

        player.setFlipX(!player.facingRight);
    }

    shootProjectile(player, shootingUp = false) {
        const isSmg = player.weaponId === 'smg';
        const isShotgun = player.weaponId === 'shotgun';

        const speed = isSmg ? 520 : (isShotgun ? 460 : 400);
        const damage = isSmg ? this.SMG_DAMAGE : (isShotgun ? this.SHOTGUN_DAMAGE : this.PISTOL_DAMAGE);

        let baseAngle = 0;
        if (shootingUp) baseAngle = -Math.PI / 2;
        else baseAngle = player.facingRight ? 0 : Math.PI;

        if (isShotgun) {
            // spread
            const pelletCount = 5;
            const totalSpreadDeg = 18;
            const totalSpreadRad = Phaser.Math.DegToRad(totalSpreadDeg);

            for (let p = 0; p < pelletCount; p++) {
                const t = pelletCount === 1 ? 0.5 : (p / (pelletCount - 1));
                const angleOffset = (t - 0.5) * totalSpreadRad;
                const angle = baseAngle + angleOffset;

                this.projectiles.push({
                    x: player.x,
                    y: player.y,
                    active: true,
                    velocityX: Math.cos(angle) * speed,
                    velocityY: Math.sin(angle) * speed,
                    playerNum: player.playerNum,
                    damage
                });
            }
            return;
        }

        // SMG spread or pistol straight
        const spreadDeg = isSmg ? 7 : 0;
        const spreadRad = Phaser.Math.DegToRad(spreadDeg);
        const angleOffset = isSmg ? Phaser.Math.FloatBetween(-spreadRad, spreadRad) : 0;

        const angle = baseAngle + angleOffset;

        this.projectiles.push({
            x: player.x,
            y: player.y,
            active: true,
            velocityX: Math.cos(angle) * speed,
            velocityY: Math.sin(angle) * speed,
            playerNum: player.playerNum,
            damage
        });
    }

    updateSecondary(player, keyObj, dtMs) {
        if (!player || player.dead) return;
        if (!player.secondaryId) return;

        const def = this.itemsCatalog[player.secondaryId];
        if (!def || def.kind !== 'secondary') return;

        if (player.secondaryCooldownMs > 0) {
            player.secondaryCooldownMs = Math.max(0, player.secondaryCooldownMs - dtMs);
        }

        if (keyObj.isDown && player.secondaryCooldownMs <= 0) {
            if (def.id === 'barrierScroll') {
                this.startDamageCooldown(player, def.durationMs);
                player.secondaryCooldownMs = def.cooldownMs;
            }
        }
    }

    updatePentagramInteraction() {
        if (!this.canUsePentagram()) return;

        const p1FootY = this.player1.body ? this.player1.body.bottom : this.player1.y;
        const p2FootY = this.player2.body ? this.player2.body.bottom : this.player2.y;

        const tol = 6;

        const p1In = (this.player1.x >= this.pentagramZone.left && this.player1.x <= this.pentagramZone.right) &&
            (p1FootY >= this.pentagramZone.top - tol && p1FootY <= this.pentagramZone.bottom + tol);

        const p2In = (this.player2.x >= this.pentagramZone.left && this.player2.x <= this.pentagramZone.right) &&
            (p2FootY >= this.pentagramZone.top - tol && p2FootY <= this.pentagramZone.bottom + tol);

        if (p1In) this.pentagramLastPromptPlayerNum = 1;
        if (p2In) this.pentagramLastPromptPlayerNum = 2;

        const showFor =
            (this.pentagramLastPromptPlayerNum === 1 && p1In) ? this.player1 :
                (this.pentagramLastPromptPlayerNum === 2 && p2In) ? this.player2 :
                    (p1In ? this.player1 : (p2In ? this.player2 : null));

        if (!showFor) return;

        this.showPentagramPunchPromptForPlayer(showFor);

        const punchDown = (showFor.playerNum === 1) ? this.keys.G.isDown : this.keys.NUMPAD_0.isDown;

        const pressedNow = punchDown && !showFor._pentagramPunchHeld;
        showFor._pentagramPunchHeld = punchDown;

        if (!pressedNow) return;

        this.pentagramSouls -= this.pentagramCost;

        const rolled = this.rollPentagramItems(2);

        const cx = this.pentagramZone.centerX;
        const cy = this.pentagramZone.centerY;

        const leftDrop = this.spawnItemDrop(rolled[0], cx - 8, cy - 8);
        const rightDrop = this.spawnItemDrop(rolled[1], cx + 8, cy - 8);

        this.enableItemPhysicsForPentagram(leftDrop, -180);
        this.enableItemPhysicsForPentagram(rightDrop, 180);
    }

    update() {
        if (this.gameOver) return;

        // pause toggle
        if (Phaser.Input.Keyboard.JustDown(this.keys.ESC)) {
            this.togglePause();
        }
        if (this.isPaused) return;

        this.gameTime += 1 / 60;

        const dtMs = 16;

        // update damage cooldown timers
        this.updateDamageCooldown(this.player1, dtMs);
        this.updateDamageCooldown(this.player2, dtMs);

        // update secondary activatables
        this.updateSecondary(this.player1, this.keys.J, dtMs);
        this.updateSecondary(this.player2, this.keys.NUMPAD_2, dtMs);

        if (!this.player1.dead) {
            this.updatePlayer(this.player1, this.keys.A, this.keys.D, this.keys.W, this.keys.S, this.keys.G, this.keys.H);
        } else {
            this.player1.deathTime += 0.016;
            if (this.player1.deathTime > 2) this.player1.body.setVelocity(0, 0);
        }

        if (!this.player2.dead) {
            this.updatePlayer(this.player2, this.keys.left, this.keys.right, this.keys.up, this.keys.down, this.keys.NUMPAD_0, this.keys.NUMPAD_1);
        } else {
            this.player2.deathTime += 0.016;
            if (this.player2.deathTime > 2) this.player2.body.setVelocity(0, 0);
        }

        // Update held weapon visuals
        this.updateHeldWeapons();

        // ===== REVIVE UI / LOGIC =====
        this.revivePromptText.setText('');
        this.revivePromptText.setAlpha(1);
        this.reviveRingGraphics.clear();

        this.clearPentagramPrompt();

        // cooldowns
        if (this.player1.shootCooldown > 0) this.player1.shootCooldown -= 1;
        if (this.player2.shootCooldown > 0) this.player2.shootCooldown -= 1;

        if (this.player1.punchTimer > 0) this.player1.punchTimer -= 0.016;
        if (this.player2.punchTimer > 0) this.player2.punchTimer -= 0.016;

        this.player1.punchActive = this.player1.punchTimer > 0;
        this.player2.punchActive = this.player2.punchTimer > 0;

        if (this.player1.body.blocked.down) this.player1.jumpsRemaining = 1;
        if (this.player2.body.blocked.down) this.player2.jumpsRemaining = 1;

        // projectile trail + movement (per-player layers)
        this.trailGraphics.clear(); // old layer remains unused
        this.p1TrailGraphics.clear();
        this.p2TrailGraphics.clear();

        for (let i = this.projectiles.length - 1; i >= 0; i--) {
            const proj = this.projectiles[i];
            if (!proj.active) {
                this.projectiles.splice(i, 1);
                continue;
            }

            const oldX = proj.x;
            const oldY = proj.y;
            proj.x += proj.velocityX * 0.016;
            proj.y += proj.velocityY * 0.016;

            const g = (proj.playerNum === 1) ? this.p1TrailGraphics : this.p2TrailGraphics;
            g.lineStyle(2, 0xffff00, 1);
            g.lineBetween(oldX, oldY, proj.x, proj.y);
        }

        this.updateBats();
        this.updateItemDrops();

        // pickup items via punch zones
        if (this.player1.punchActive && !this.player1.dead) {
            for (let i = this.itemDrops.length - 1; i >= 0; i--) {
                const drop = this.itemDrops[i];
                if (!drop || drop.destroyed) continue;
                if (this.isDropInPunchZone(this.player1, drop)) {
                    this.tryPickupItem(this.player1, i);
                    break;
                }
            }
        }
        if (this.player2.punchActive && !this.player2.dead) {
            for (let i = this.itemDrops.length - 1; i >= 0; i--) {
                const drop = this.itemDrops[i];
                if (!drop || drop.destroyed) continue;
                if (this.isDropInPunchZone(this.player2, drop)) {
                    this.tryPickupItem(this.player2, i);
                    break;
                }
            }
        }

        // pentagram interaction
        this.updatePentagramInteraction();

        // souls trail update
        this.updateSoulTrail(dtMs);

        // health bars
        this.healthBarGraphics.clear();
        this.drawHealthBar(this.player1, this.player1.x, this.player1.y - 35);
        this.drawHealthBar(this.player2, this.player2.x, this.player2.y - 35);

        // UI text
        this.timerText.setText(this.formatTime(Math.floor(this.gameTime)));
        this.healthText1.setText(`P1 HP: ${Math.floor(this.player1.health)}/100`);
        this.scoreText1.setText(`P1 Score: ${this.player1.score}`);
        this.healthText2.setText(`P2 HP: ${Math.floor(this.player2.health)}/100`);
        this.scoreText2.setText(`P2 Score: ${this.player2.score}`);

        if (this.player1.dead && this.player2.dead) {
            this.gameOver = true;
            this.showGameOver();
        }
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    physics: {
        default: 'arcade',
        arcade: { gravity: { y: 400 }, debug: false }
    },
    scene: [MenuScene, GameScene],
    render: { backgroundColor: '#131A1A' }
};

const game = new Phaser.Game(config);

document.body.style.backgroundColor = '#131A1A';
document.body.style.margin = '0';
document.body.style.padding = '0';