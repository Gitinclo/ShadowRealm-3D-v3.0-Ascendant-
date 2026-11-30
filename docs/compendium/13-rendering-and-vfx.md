# Rendering, Shaders, Lighting & VFX Specs (50 Entries)

- **Last Updated:** 29/11/2026
- **Version:** 3.0.0 "Ascendant"
- **Domain:** Graphics Pipeline
- **Documented Entries:** 50
- **Canonical References:** `src/game/engine.ts`, `src/game/models.ts`, `src/index.css`

## Complete Entry Registry

| ID | Entry | Specification / Summary |
| --- | --- | --- |
| `VFX-01` | **ACES Filmic Tone Mapping** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-02` | **SRGB Output Color Space** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-03` | **RoomEnvironment PMREM IBL** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-04` | **PCF Soft Shadow Filtering** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-05` | **Directional Sunlight Frustum** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-06` | **Hemisphere Sky Ground Fill** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-07` | **Exponential Distance Fog** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-08` | **Day Sky Gradient Blend** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-09` | **Night Sky Moonlight Blend** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-10` | **Shadow Spire Emissive Core** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-11` | **Safe Clearing Lantern Glow** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-12` | **Whispering Forest Canopy Tint** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-13` | **Scorched Desert Dune Albedo** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-14` | **Obsidian Mountain Basalt Specular** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-15` | **Cursed Wastes Void Mist** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-16` | **Hero Knight Gold Trim** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-17` | **Hero Mage Arcane Mantle** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-18` | **Hero Rogue Umbral Cloak** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-19` | **Hero Shaman Spirit Totem** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-20` | **Hit Flash Emissive Pulse** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-21` | **Critical Strike Gold Sparks** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-22` | **Standard Hit Crimson Sparks** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-23` | **Power Ability Class Burst** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-24` | **Heal Emerald Surge** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-25` | **Dash Slipstream Trail** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-26` | **Jump Dust Landing Ring** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-27` | **Domain Expansion Violet Dome** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-28` | **Domain Ground Rune Ring** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-29` | **Domain Freeze Frost Tint** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-30` | **Teraton Bomb Shockwave Sphere** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-31` | **Teraton Cyan Plasma Burst** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-32` | **Void Shade Bolt Projectile** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-33` | **Boss Aura Crimson Halo** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-34` | **Enemy Death Dissolve Burst** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-35` | **Status Burn Ember Particles** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-36` | **Status Freeze Ice Shards** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-37` | **Status Poison Toxic Spores** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-38` | **Status Stun Star Orbit** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-39` | **VirtualJoystick Ripple Keyframe** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-40` | **VirtualJoystick Rim Glow** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-41` | **HUD Obsidian Panel Glass** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-42` | **Trailing HP Ghost Transition** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-43` | **Low HP Crimson Vignette** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-44` | **Domain Violet Vignette** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-45` | **Minimap Polar Ring Styling** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-46` | **Boss Bar Crimson Fill** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-47` | **Reduced Motion Transition Cut** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-48` | **Software GL Pixel Ratio Cap** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-49` | **WebGL Antialias Hardware Gate** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
| `VFX-50` | **Post Resize Aspect Projection** | Three.js 0.187.0 WebGL2 PBR + software-WebGL fallback verified. |
