# Notice

Hosted as two parts: the page (`index.html`, `site.css`, `site.js`, `fonts/`, `logos/`, posters `media/*.jpg`)
in OpenPerceptionX/OpenPerceptionX.github.io `public/Dive2Rise/` (https://opendrivelab.com/Dive2Rise/), and the videos (`media/*.mp4`) and the
browser demo (`demo/`) in OpenDriveLab/opendrivelab.github.io `Dive2Rise/` (https://opendrivelab.github.io/Dive2Rise/).

- **Page code** (`index.html`, `site.css`, `site.js`) and **demo code** (`demo/js`, `demo/index.html`,
  `demo/style.css`): Apache License 2.0.
- **Videos and images** in `media/`: recorded and rendered by the authors.
- **Fonts** in `fonts/`: Figtree and JetBrains Mono, SIL Open Font License 1.1.
- **Robot model** (`demo/assets/k1_scene.mjb`): compiled from the Booster K1 MJCF and meshes, Copyright 2025 Booster
  Robotics Technology Co., Ltd., Apache License 2.0.
- **Pitch model** (`demo/assets/hku_field.glb`): visual model of a football pitch at The University of Hong Kong,
  including the HKU wordmark. The HKU name and logo are trademarks of The University of Hong Kong.
- **Logos** (`logos/`, `demo/assets/logos/`): Booster Robotics, The University of Hong Kong and OpenDriveLab logos, trademarks of their owners.
- **Third-party libraries** in `demo/vendor/`: MuJoCo (Apache 2.0), onnxruntime-web (MIT), three.js (MIT). Each
  keeps its own licence.
- **Walk-back reference motions**: `demo/assets/walk.onnx` contains the walk policy and, packed in, a motion
  database retargeted from the Ubisoft La Forge Animation Dataset (LAFAN1). LAFAN1 is licensed under CC BY-NC-ND 4.0
  (https://github.com/ubisoft/ubisoft-laforge-animation-dataset). This file is for non-commercial use only.
- **Get-up reference motions** (`demo/assets/getup_db.*`): six clips from BONES-SEED, retargeted to the K1 (via GMR,
  MIT). Use under the BONES-SEED data license.
- **Trained policies** (`demo/assets/*.onnx`) were trained on such data: the walk tracker on LAFAN1, the get-up
  policy on BONES-SEED, the save policy's style prior on FAPESP penalty-dive reconstructions, 100STYLE (CC BY 4.0),
  LAFAN1 and GVHMR reconstructions of goalkeeping videos.
