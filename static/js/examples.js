// Content for the demo video and the project page. Captions transcribed from the paper figures.
const IMG = 'static/img/';
const AUTHORS = [
  ['Silong Yong', '1,2'], ['Yu Duan', '2,3'], ['Yilin Wang', '2'], ['Mang Tik Chiu', '2'], ['Ayush Shrivastava', '2'],
  ['Zhixin Shu', '2'], ['Yuqian Zhou', '2'], ['Xu Ma', '2'], ['Ding Liu', '2'], ['Lingzhi Zhang', '2'],
  ['Eli Shechtman', '2'], ['Sohrab Amirghodsi', '2'], ['Yaqi Xie', '4'], ['Katia Sycara', '1'], ['Xiaohang Zhan', '2,\u2020'],
];
const AFFIL = '<sup>1</sup>Carnegie Mellon University &nbsp; <sup>2</sup>Adobe &nbsp; <sup>3</sup>MIT &nbsp; <sup>4</sup>UIUC &nbsp;&nbsp; <sup>\u2020</sup>Project Leader';

const TEASER = {
  src: IMG + 'fig01_teaser_v3_00.jpg', edit: IMG + 'fig01_teaser_v3_01.jpg', instr: 'Remove the vase.',
  checks: [
    ['GATE', 'vase gone from table', 'VQA', '0.96', 0],
    ['GATE', 'no tulips left', 'VQA', '0.91', 0],
    ['GATE', 'vase gone from mirror', 'VQA', '0.04', 1],
    ['soft', 'change stays local', 'change map', '0.12', 1],
    ['soft', 'candlesticks kept', 'instance sim', '0.83', 0],
    ['soft', 'scene edges kept', 'edge map', '0.94', 0],
  ],
};

const SYSTEM = [
  { src: IMG + 'fig02_system_v5_00.jpg', instr: 'Remove the upper yellow fish and the white fish on the right',
    recipe: [['upper yellow fish gone', 'edit \u00b7 vqa'], ['right white fish gone', 'edit \u00b7 vqa'], ['lower yellow fish kept', 'scene \u00b7 vqa'],
      ['left white fish kept', 'scene \u00b7 vqa'], ['edits stay local (soft)', 'scene \u00b7 change_map'], ['no pixel shift', 'spatial \u00b7 align'], ['no zoom', 'spatial \u00b7 align']],
    edits: [[IMG + 'fig02_system_v5_01.jpg', '0.06', 'lower yellow fish kept \u00b7 left white fish kept', 0],
      [IMG + 'fig02_system_v5_02.jpg', '0.11', 'right white fish gone', 0],
      [IMG + 'fig02_system_v5_03.jpg', '0.97', 'all gate checks pass', 1]] },
  { src: IMG + 'fig02_system_v5_04.jpg', instr: 'Add a red fish above the light yellow fish and a red fish on the upper right',
    recipe: [['two red fish added', 'edit \u00b7 vqa'], ['one above the yellow fish', 'spatial \u00b7 vqa'], ['one at the upper right', 'spatial \u00b7 vqa'],
      ['yellow fish unchanged', 'identity \u00b7 instance_sim'], ['orange fish unchanged', 'identity \u00b7 instance_sim'], ['edits stay local (soft)', 'scene \u00b7 change_map'], ['no pixel shift', 'spatial \u00b7 align']],
    edits: [[IMG + 'fig02_system_v5_05.jpg', '0.18', 'one above the yellow fish \u00b7 yellow & orange fish unchanged', 0],
      [IMG + 'fig02_system_v5_06.jpg', '0.27', 'yellow fish unchanged \u00b7 orange fish unchanged', 0],
      [IMG + 'fig02_system_v5_07.jpg', '0.98', 'all gate checks pass', 1]] },
];

const TOOLS = [
  ['Semantic', [['Qwen3-VL-8B', 'P(yes) for a yes/no question'], ['SigLIP2', 'image\u2013text match']]],
  ['Text', [['PaddleOCR', 'text read in a region'], ['PaddleOCR + line alignment', 'changed / added / removed lines']]],
  ['Grounding', [['SAM 3', 'detect, count instances'], ['SAM 3 + geometry', 'spatial relation']]],
  ['Color', [['CIE Lab', 'CIEDE2000 \u0394E, hue / chroma shift'], ['SigLIP2', 'extent of global attribute']]],
  ['Alignment', [['SIFT + RANSAC', 'global shift / scale / rotation'], ['SAM 3, Canny', 'silhouette IoU, edge P/R']]],
  ['3D & pose', [['Depth-Anything-V2, VGGT', 'depth order, camera pose, yaw'], ['RAFT, ViTPose+', 'optical flow, joint angles']]],
  ['Preservation', [['Lab \u0394E + DINOv2', 'change inside vs. outside'], ['LPIPS, SSIM, DISTS', 'masked perceptual distance']]],
  ['Identity', [['ArcFace', 'face-embedding cosine'], ['DINOv2 + SigLIP2', 'same-instance similarity']]],
  ['Quality', [['MANIQA + TOPIQ-NR', 'no-reference quality'], ['Laplacian / FFT', 'over-smoothing / sharpening']]],
];

const HUMAN = [['EditScore', 0.62], ['VIEScore', 0.70], ['VLM judge', 0.71], ['EditReward-MiMo', 0.74], ['EditReward-Qwen', 0.75], ['Ours', 0.84]];

// filter examples: [index in figure, verdict text, instruction]
const DISCARD = [
  [0, 'DISCARD \u00b7 0.02', 'faces changed (identity 0.19)', 'Add a handlebar mustache to the men.'],
  [1, 'DISCARD \u00b7 0.39', "man's shirt also yellow", "Change the color of the boy's red t-shirt to bright yellow."],
  [2, 'DISCARD \u00b7 0.43', 'person not removed', 'Remove the person sitting at the table in the background.'],
  [3, 'DISCARD \u00b7 0.56', 'plant not on lower shelf', 'Add a potted plant to the lower shelf.'],
  [4, 'DISCARD \u00b7 0.00', 'no map on the seat', 'Add an unfolded city map to the seat.'],
  [5, 'DISCARD \u00b7 0.10', 'other people removed too', 'Remove the woman standing in the background wearing a purple and black dress.'],
  [6, 'DISCARD \u00b7 0.82', '0.82, but content shifted', 'Change the color of the train from red to blue.'],
  [7, 'DISCARD \u00b7 0.24', 'changes outside the light', 'Change the color of the traffic light from red to green.'],
  [8, 'DISCARD \u00b7 0.59', "doll's green hair recolored", 'Change the color of the green frog costume on the doll to purple.'],
  [9, 'DISCARD \u00b7 0.12', 'new text not legible', "Replace the text 'YOURSAFETYISOURFIRSTPRIORITY' with 'DOWNLOADTHEEMBERINNSAPP'."],
  [10, 'DISCARD \u00b7 0.02', "'MEX' not rendered", "Replace the text 'EXIC' with 'MEX'."],
  [11, 'DISCARD \u00b7 0.09', 'other text altered', "Replace the text 'The' with 'A'."],
];
const KEEP = [
  [0, 'KEEP \u00b7 0.84', 'mic replaced; singer, crowd kept', 'Change the red microphone to a black wireless microphone.'],
  [1, 'KEEP \u00b7 0.91', 'style applied; layout kept', 'Apply a glitch art style to the image.'],
  [2, 'KEEP \u00b7 0.84', 'wings gold; people, table kept', 'Change the material of the chicken wings to shiny gold.'],
  [3, 'KEEP \u00b7 0.74', 'curls on guitarist only', "Change the central guitarist's spiky orange hair into long, flowing big wavy curls."],
  [4, 'KEEP \u00b7 0.89', 'red hair; face identity kept', "Change the man's hair color to a vibrant red."],
  [5, 'KEEP \u00b7 0.95', 'slide gone; scene aligned', 'Remove that bright red slide.'],
  [6, 'KEEP \u00b7 1.00', 'meteor added; caravan removed', 'Add a glowing meteor streaking overhead and remove the camel caravan crossing.'],
  [7, 'KEEP \u00b7 0.88', 'puppy gone; picnic kept', 'Erase the puppy running around.'],
  [8, 'KEEP \u00b7 0.89', 'B&W film look; structure kept', 'Apply a vintage black and white film effect with high contrast and grainy texture.'],
  [9, 'KEEP \u00b7 0.90', 'stool blue; rest unchanged', 'Change the color of the red stool to blue.'],
  [10, 'KEEP \u00b7 0.99', 'text reads HUGS; rest kept', "Replace the text 'FREE' with 'HUGS'."],
  [11, 'KEEP \u00b7 0.92', 'leaf text replaced; tree kept', 'Replace the complex mathematical formulas on the leaves with elegant, handwritten inspirational quotes.'],
];

const BOK_COLS = [['Source', ''], ['Ours', 'agentic verifier'], ['VLM judge', ''], ['EditReward-Qwen', ''], ['EditReward-MiMo', ''], ['EditScore-7B', '']];
const BOK = [
  { k: 1, model: 'FLUX.2-klein-4B', instr: 'add a black horse walking to the left on below the person',
    cells: [['0.79', 1, 'walks left, below person'], ['0.07', 0, 'walks right, not below person'], ['0.06', 0, 'not below the person'], ['0.32', 0, 'walks right'], ['0.29', 0, 'walks right']] },
  { k: 2, model: 'Qwen-Image-2.1', instr: 'Replace the dark shadow of the person with a woman in a summer dress, standing\u2026',
    cells: [['0.73', 1, "woman in the shadow's place"], ['0.23', 0, 'shadow not replaced in place'], ['0.25', 0, 'shadow not replaced in place'], ['0.25', 0, 'shadow not replaced in place'], ['0.41', 0, 'shadow not replaced in place']] },
  { k: 4, model: 'FLUX.2-klein-4B', instr: "Make the elk's antlers look like they're made of polished stone",
    cells: [['0.57', 1, 'stone antlers, fur kept'], ['0.28', 0, 'not stone; fur recolored'], ['0.45', 0, 'fur recolored'], ['0.04', 0, 'not stone; fur recolored'], ['0.38', 0, 'antlers not stone']] },
];

const RL_COLS = [['Source', ''], ['Base editor', 'no RL'], ['RL \u00b7 Edit-R1 reward', 'MLLM score'], ['RL \u00b7 our reward', 'agentic verifier']];
const RL = [
  { k: 0, instr: 'Precisely segment the man from the blue sky background.',
    cells: [['IF 0 \u00b7 VQ 1 \u00b7 PR 0', 0, 'man replaced by silhouette'], ['IF 0 \u00b7 VQ 0 \u00b7 PR 0', 0, 'man replaced by silhouette'], ['IF 6 \u00b7 VQ 6 \u00b7 PR 7', 1, 'clean cutout; hair kept']] },
  { k: 1, instr: 'Replace the current sunset sky background with a realistic, high-end home interior setting\u2026',
    cells: [['IF 0 \u00b7 VQ 7 \u00b7 PR 0', 0, 'chandelier replaced'], ['IF 2 \u00b7 VQ 6 \u00b7 PR 2', 0, 'chandelier replaced'], ['IF 9 \u00b7 VQ 7 \u00b7 PR 7', 1, 'room added; chandelier kept']] },
  { k: 3, instr: 'Transform the content displayed on the computer screen.',
    cells: [['IF 7 \u00b7 VQ 6 \u00b7 PR 4', 0, 'whole scene tinted green'], ['IF 7 \u00b7 VQ 6 \u00b7 PR 3', 0, 'whole scene tinted green'], ['IF 9 \u00b7 VQ 7 \u00b7 PR 9', 1, 'only the screen changed']] },
  { k: 4, instr: "Modify the woman's long flowing white hair into a classic Hime cut style, adding straight, blunt-cut sidelocks\u2026",
    cells: [['IF 6 \u00b7 VQ 6 \u00b7 PR 3', 0, 'long hair cut short'], ['IF 6 \u00b7 VQ 6 \u00b7 PR 3', 0, 'long hair cut short'], ['IF 7 \u00b7 VQ 7 \u00b7 PR 9', 1, 'bangs added; long hair kept']] },
  { k: 5, instr: "Transform the text 'Floating Cities of Elysium' on the central archway into a glowing, crystalline ice style\u2026",
    cells: [['IF 7 \u00b7 VQ 7 \u00b7 PR 2', 0, 'whole scene restyled'], ['IF 7 \u00b7 VQ 7 \u00b7 PR 0', 0, 'whole scene restyled'], ['IF 7 \u00b7 VQ 9 \u00b7 PR 6', 1, 'only the arch text iced']] },
];

// RSI (fig05b): ours, source | round 0 | intermediate | round 15
const RSI_OURS = [
  { instr: 'Remove the nearer zebra.', b: [['0.06 fail', 0, '\u2717 zebra remains, shifted'], ['R4 \u00b7 0.97 pass', 1, '\u2713 zebra gone, rest kept'], ['0.94 pass', 1, '\u2713 still passes']] },
  { instr: 'Change the season to autumn with orange leaves.', b: [['0.74 fail', 0, '\u2717 content shifted'], ['R1 \u00b7 0.83 pass', 1, '\u2713 autumn, scene kept'], ['0.85 pass', 1, '\u2713 still passes']] },
  { instr: 'Remove the youngest monkey.', b: [['0.01 fail', 0, '\u2717 baby monkey remains'], ['R5 \u00b7 0.01 fail', 0, '\u2717 baby still there'], ['0.63 pass', 1, '\u2713 baby removed']] },
];
// RSI (fig05_rsi): rabbit, per feedback source: round 0 | intermediate | round 15
const RSI_METHODS = [
  ['Plain VLM', [['0.33 borderline', 0, '\u2717 misses rabbit'], ['R4 \u00b7 0.33 borderline', 0, '\u2717 same feedback'], ['0.33 borderline', 0, '\u2717 same feedback']]],
  ['EditReward', [['0.20', 0, '\u2717 score only'], ['R4 \u00b7 0.19', 0, '\u2717 score only'], ['0.19', 0, '\u2717 score only']]],
  ['EditScore', [['0.86 pass', 1, '\u2717 "white rabbit removed"'], ['R12 \u00b7 0.86 pass', 1, '\u2717 misses lost rabbit'], ['0.84 pass', 1, '\u2717 still passes']]],
  ['VIEScore', [['0.00 fail', 0, '\u2713 "opposite of edit"'], ['R4 \u00b7 0.42 borderline', 0, '\u2717 "removed, clean"'], ['0.42 borderline', 0, '\u2717 blurred rabbit stays']]],
  ['Ours', [['0.03 fail', 0, '\u2713 black rabbit present'], ['R4 \u00b7 0.46 fail', 0, '\u2713 gone; \u2717 not inpainted'], ['0.51 fail', 0, '\u2713 gone; \u2717 not inpainted']]],
];

const TRACES = [
  { instr: 'Make the woman walk away from the point of view.', b: [['R0 \u00b7 0.81 pass', 1, '\u2717 hallway changed too'], ['R1 \u00b7 0.83 pass', 1, '\u2717 hallway changed too'], ['R2 \u00b7 0.97 pass', 1, '\u2713 all checks met'], ['R10 \u00b7 1.00 pass', 1, '\u2713 all checks met'], ['R15 \u00b7 0.99 pass', 1, '\u2713 all checks met']] },
  { instr: 'Apply a wide-angle fisheye lens distortion.', b: [['R0 \u00b7 0.74 pass', 1, '\u2713 all checks met'], ['R1 \u00b7 0.68 pass', 1, '\u2717 fisheye warp not detected'], ['R2 \u00b7 0.86 pass', 1, '\u2713 all checks met'], ['R5 \u00b7 0.82 pass', 1, '\u2713 all checks met'], ['R15 \u00b7 0.82 pass', 1, '\u2713 all checks met']] },
  { instr: 'Show the effects of 100 years of erosion and rust.', b: [['R0 \u00b7 0.63 fail', 0, '\u2717 pixel shift; scene outside car changed'], ['R1 \u00b7 0.75 pass', 1, '\u2713 aligned; \u2717 scene outside car changed'], ['R2 \u00b7 0.74 pass', 1, '\u2713 aligned; \u2717 scene outside car changed'], ['R5 \u00b7 0.75 pass', 1, '\u2713 aligned; \u2717 scene outside car changed'], ['R15 \u00b7 0.75 pass', 1, '\u2713 aligned; \u2717 scene outside car changed']] },
  { instr: 'Remove the leftmost two chickens.', b: [['R0 \u00b7 0.74 fail', 0, '\u2717 pixel shift; edges outside'], ['R1 \u00b7 0.82 pass', 1, '\u2713 aligned; \u2717 edges outside'], ['R2 \u00b7 0.85 pass', 1, '\u2713 all checks met'], ['R4 \u00b7 0.95 pass', 1, '\u2713 all checks met'], ['R15 \u00b7 0.94 pass', 1, '\u2713 all checks met']] },
  { instr: 'Remove the fluffiest white dog.', b: [['R0 \u00b7 0.83 fail', 0, '\u2717 pixel shift; color outside'], ['R1 \u00b7 0.89 pass', 1, '\u2713 aligned; \u2717 color outside'], ['R4 \u00b7 1.00 pass', 1, '\u2713 all checks met'], ['R7 \u00b7 1.00 pass', 1, '\u2713 all checks met'], ['R15 \u00b7 1.00 pass', 1, '\u2713 all checks met']] },
  { instr: 'Add a warm tone.', b: [['R0 \u00b7 0.57 fail', 0, '\u2717 pixel shift; content redrawn'], ['R1 \u00b7 0.76 pass', 1, '\u2713 aligned; \u2717 content redrawn'], ['R2 \u00b7 0.76 pass', 1, '\u2713 aligned; \u2717 content redrawn'], ['R4 \u00b7 0.76 pass', 1, '\u2713 aligned; \u2717 content redrawn'], ['R15 \u00b7 0.99 pass', 1, '\u2713 all checks met']] },
];
window.EX={TEASER,DISCARD,KEEP,BOK_COLS,BOK,RL_COLS,RL,RSI_METHODS};
