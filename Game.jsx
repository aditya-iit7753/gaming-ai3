import Phaser from "phaser";
import { useEffect } from "react";

export default function Game({ config }) {
  useEffect(() => {
    const game = new Phaser.Game({
      type: Phaser.AUTO,
      width: 800,
      height: 500,
      parent: "game-container",
      scene: {
        preload,
        create
      }
    });

    function preload() {
      this.load.image("player", "https://labs.phaser.io/assets/sprites/phaser-dude.png");
      this.load.image("enemy", "https://labs.phaser.io/assets/sprites/space-baddie.png");
    }

    function create() {
      const player = this.physics.add.sprite(400, 400, "player");
      player.setCollideWorldBounds(true);

      config.enemies.forEach((e, i) => {
        this.physics.add.sprite(100 + i * 100, 100, "enemy");
      });
    }

    return () => game.destroy(true);
  }, [config]);

  return <div id="game-container"></div>;
}
