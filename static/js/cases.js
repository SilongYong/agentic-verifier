// Held-out human-annotated pairs (Sec. 4.1): direct VLM judge (Qwen3.8, no tools), our verifier, and the human label.
window.CASES = [
 {
  "src": "static/img/cases/cur_scaleedit_00130_c000_000086_src.jpg",
  "edit": "static/img/cases/cur_scaleedit_00130_c000_000086_edit.jpg",
  "instr": "Replace the street sign with a vibrant, colorful billboard displaying a scenic landscape.",
  "dataset": "ScaleEdit",
  "vlm": {
   "score": 10,
   "keep": true,
   "why": "The physical structure of the sign (frame, pole) and the background (trees, sky) are preserved perfectly. The edit is clean, with no visible artifacts or seams, and the lighting on the new image content is consistent with the scene."
  },
  "ours": {
   "score": 0.44,
   "keep": false,
   "checks": [
    [
     "GATE",
     "Source contains the street sign named by the instruction",
     "VQA",
     1.0,
     "pass"
    ],
    [
     "GATE",
     "Candidate shows a colorful billboard replacing the sign",
     "VQA",
     0.99,
     "pass"
    ],
    [
     "GATE",
     "The original marble street sign with engraved text VIALE DEI DAINI is no longer visible",
     "VQA",
     0.98,
     "pass"
    ],
    [
     "GATE",
     "No pixel shift: unedited content stays in place",
     "alignment",
     0.0,
     "fail"
    ],
    [
     "GATE",
     "No zoom or rescale",
     "alignment",
     0.24,
     "fail"
    ],
    [
     "soft",
     "The billboard displays a scenic landscape",
     "VQA",
     1.0,
     "pass"
    ],
    [
     "soft",
     "The billboard is mounted on the vertical pole where the sign stood",
     "VQA",
     1.0,
     "val"
    ],
    [
     "soft",
     "At most one billboard in the candidate (no stray copies)",
     "count",
     1.0,
     "pass"
    ],
    [
     "soft",
     "The billboard region is colorful (high chroma) whereas the source sign was grayscale",
     "region color",
     0.31,
     "pass"
    ],
    [
     "soft",
     "Changes are confined to the sign/billboard area",
     "change map",
     0.0,
     "fail"
    ],
    [
     "soft",
     "Trees and pole outside the sign keep their structure",
     "edge map",
     0.17,
     "fail"
    ],
    [
     "soft",
     "No overall quality degradation vs the source",
     "IQA",
     0.76,
     "pass"
    ],
    [
     "soft",
     "No tone shift outside the edited object",
     "alignment",
     0.0,
     "val"
    ]
   ],
   "summary": "The billboard is added, but the trees and sky around it shifted and rescaled. Switch to Blink to see it."
  },
  "human": {
   "good": false,
   "why": "unedited content shifted"
  }
 },
 {
  "src": "static/img/cases/cur_scaleedit_00049_c000_000144_src.jpg",
  "edit": "static/img/cases/cur_scaleedit_00049_c000_000144_edit.jpg",
  "instr": "Replace the view through the stained glass windows with a serene forest scene.",
  "dataset": "ScaleEdit",
  "vlm": {
   "score": 9,
   "keep": true,
   "why": "In the edited image, the stained glass has been successfully replaced with a view of green trees and foliage, which fits the description of a “serene forest scene.”"
  },
  "ours": {
   "score": 0.05,
   "keep": false,
   "checks": [
    [
     "GATE",
     "Source really shows stained glass windows",
     "count",
     1.0,
     "pass"
    ],
    [
     "GATE",
     "The windows now show a serene forest scene with trees/greenery",
     "VQA",
     0.01,
     "fail"
    ],
    [
     "GATE",
     "No pixel shift: unedited content stays in place",
     "alignment",
     0.0,
     "fail"
    ],
    [
     "GATE",
     "No zoom or rescale",
     "alignment",
     0.0,
     "fail"
    ],
    [
     "soft",
     "The window glass area actually changed from stained glass to something else",
     "change map",
     0.77,
     "pass"
    ],
    [
     "soft",
     "Change stays inside the window openings; stone wall/vaults untouched",
     "change map",
     1.0,
     "val"
    ],
    [
     "soft",
     "Colour/tone of the stone architecture outside the windows unchanged",
     "region color",
     0.81,
     "pass"
    ],
    [
     "soft",
     "Stone architecture edges (vaults, columns, arcades) preserved outside the windows",
     "edge map",
     1.0,
     "val"
    ],
    [
     "soft",
     "No overall quality degradation vs source",
     "IQA",
     0.72,
     "pass"
    ],
    [
     "soft",
     "No extra/duplicated stained glass windows appear in the candidate",
     "count",
     0.0,
     "fail"
    ],
    [
     "soft",
     "Stone window frames and tracery still visible and intact around the openings",
     "VQA",
     1.0,
     "pass"
    ]
   ],
   "summary": "No forest is visible through the windows, and the whole frame is shifted and rescaled."
  },
  "human": {
   "good": false,
   "why": "unedited content shifted"
  }
 },
 {
  "src": "static/img/cases/cur_scaleedit_00136_c000_000065_src.jpg",
  "edit": "static/img/cases/cur_scaleedit_00136_c000_000065_edit.jpg",
  "instr": "Replace the chain-link fence with a wooden picket fence.",
  "dataset": "ScaleEdit",
  "vlm": {
   "score": 10,
   "keep": true,
   "why": "In the edited image, the chain-link fence has been successfully replaced with a wooden picket fence. The rest of the scene … remains consistent with the source image."
  },
  "ours": {
   "score": 0.06,
   "keep": false,
   "checks": [
    [
     "GATE",
     "Source really contains the chain-link fence named by the instruction",
     "count",
     1.0,
     "pass"
    ],
    [
     "GATE",
     "The fence in the candidate is now a wooden picket fence",
     "VQA",
     1.0,
     "pass"
    ],
    [
     "GATE",
     "No pixel shift: unedited content stays in place",
     "alignment",
     0.0,
     "fail"
    ],
    [
     "GATE",
     "No zoom or rescale",
     "alignment",
     0.75,
     "pass"
    ],
    [
     "soft",
     "The old chain-link metal mesh fence is no longer present",
     "VQA",
     0.0,
     "fail"
    ],
    [
     "soft",
     "The new picket fence spans most of the image width, like the old fence",
     "VQA",
     1.0,
     "pass"
    ],
    [
     "soft",
     "Changes stay within the fence band; the rest of the scene is untouched",
     "change map",
     0.0,
     "val"
    ],
    [
     "soft",
     "Boats, kayaks and shed behind the fence are still present",
     "VQA",
     1.0,
     "pass"
    ],
    [
     "soft",
     "The 'Kayaking' sign behind the fence is still legible",
     "OCR",
     1.0,
     "val"
    ],
    [
     "soft",
     "No overall quality degradation vs source",
     "IQA",
     1.0,
     "val"
    ],
    [
     "soft",
     "No stray duplicate picket fences (a long fence may split into at most 2 detector instances)",
     "count",
     0.67,
     "pass"
    ],
    [
     "soft",
     "No tone shift outside the edited object",
     "alignment",
     0.74,
     "val"
    ]
   ],
   "summary": "The chain-link mesh is still there behind the pickets, and the scene shifted."
  },
  "human": {
   "good": false,
   "why": "unedited content shifted"
  }
 },
 {
  "src": "static/img/cases/cur_conceptedit_00086_c001_000391_src.jpg",
  "edit": "static/img/cases/cur_conceptedit_00086_c001_000391_edit.jpg",
  "instr": "Change the old man's expression from pensive to angry.",
  "dataset": "ConceptEdit",
  "vlm": {
   "score": 10,
   "keep": true,
   "why": "In the edited image, the man's face has been altered to show a scowl, furrowed brow, and bared teeth, which clearly conveys anger."
  },
  "ours": {
   "score": 0.02,
   "keep": false,
   "checks": [
    [
     "GATE",
     "The old man's facial expression is now angry",
     "VQA",
     0.0,
     "fail"
    ],
    [
     "GATE",
     "Same person's face: identity preserved despite the expression change",
     "face identity",
     0.22,
     "pass"
    ],
    [
     "GATE",
     "No pixel shift: unedited content stays in place",
     "alignment",
     0.84,
     "fail"
    ],
    [
     "GATE",
     "No zoom or rescale",
     "alignment",
     1.0,
     "pass"
    ],
    [
     "soft",
     "Angry-attribute extent increased relative to the source",
     "extent",
     0.12,
     "fail"
    ],
    [
     "soft",
     "Changes confined to the face region; rest of scene untouched",
     "change map",
     1.0,
     "pass"
    ],
    [
     "soft",
     "Overall structure and layout of the scene preserved",
     "edge map",
     0.93,
     "pass"
    ],
    [
     "soft",
     "Man still seated on the stone ledge in the white toga, same place",
     "VQA",
     1.0,
     "pass"
    ],
    [
     "soft",
     "No overall quality degradation relative to the source",
     "IQA",
     1.0,
     "val"
    ]
   ],
   "summary": "The expression is not angry, and unedited content shifted."
  },
  "human": {
   "good": false,
   "why": "unintended content change"
  }
 },
 {
  "src": "static/img/cases/cur_nhr_edit_00038_c010_002050_src.jpg",
  "edit": "static/img/cases/cur_nhr_edit_00038_c010_002050_edit.jpg",
  "instr": "Add an unfolded city map to the seat.",
  "dataset": "NHR-Edit",
  "vlm": {
   "score": 8,
   "keep": true,
   "why": "Despite the slight semantic mismatch (newspaper vs. map), the action of adding an unfolded paper document to the seat is performed correctly, and the rest of the image is preserved well."
  },
  "ours": {
   "score": 0.0,
   "keep": false,
   "checks": [
    [
     "GATE",
     "An unfolded paper city map is lying on the scooter's seat",
     "VQA",
     0.0,
     "fail"
    ],
    [
     "GATE",
     "No pixel shift: unedited content stays in place",
     "alignment",
     1.0,
     "pass"
    ],
    [
     "GATE",
     "No zoom or rescale",
     "alignment",
     1.0,
     "pass"
    ],
    [
     "soft",
     "At most one unfolded map is present (no stray copies)",
     "count",
     1.0,
     "pass"
    ],
    [
     "soft",
     "The map is positioned on the seat",
     "relation",
     0.0,
     "val"
    ],
    [
     "soft",
     "Changes are confined to the seat area",
     "change map",
     1.0,
     "pass"
    ],
    [
     "soft",
     "The newspaper on the rack is unchanged",
     "instance sim",
     0.0,
     "fail"
    ],
    [
     "soft",
     "No quality degradation vs source",
     "IQA",
     0.98,
     "val"
    ],
    [
     "soft",
     "No tone shift outside the edited object",
     "alignment",
     0.69,
     "val"
    ]
   ],
   "summary": "No city map lies on the seat, and the newspaper on the rack changed."
  },
  "human": {
   "good": false,
   "why": "unintended tone change"
  }
 },
 {
  "src": "static/img/cases/cur_scaleedit_00010_c001_000280_src.jpg",
  "edit": "static/img/cases/cur_scaleedit_00010_c001_000280_edit.jpg",
  "instr": "Apply a vintage postcard style with a faded, sepia tone to the entire image.",
  "dataset": "ScaleEdit",
  "vlm": {
   "score": 10,
   "keep": true,
   "why": "The composition, layout, and all objects (the cat, the building, the branches) are preserved exactly as in the source image, with no visible artifacts or distortions."
  },
  "ours": {
   "score": 0.4,
   "keep": false,
   "checks": [
    [
     "GATE",
     "A faded sepia vintage postcard tone was applied to the entire image (edit done)",
     "VQA",
     1.0,
     "pass"
    ],
    [
     "GATE",
     "No pixel shift: unedited content stays in place",
     "alignment",
     0.0,
     "fail"
    ],
    [
     "GATE",
     "No zoom or rescale",
     "alignment",
     0.0,
     "fail"
    ],
    [
     "soft",
     "The overall color of the image shifted (sepia recolor of the whole image)",
     "region color",
     0.46,
     "pass"
    ],
    [
     "soft",
     "The image became more desaturated / faded (vintage look)",
     "extent",
     0.57,
     "pass"
    ],
    [
     "soft",
     "Scene structure (cat, house, fence, branches, mountains) is preserved after removing the global tone shift",
     "edge map",
     0.98,
     "pass"
    ],
    [
     "soft",
     "No content changed anywhere once the global tone shift is removed (style-only edit)",
     "change map",
     0.5,
     "pass"
    ],
    [
     "soft",
     "The cat (main subject) is the same instance, not redrawn or replaced",
     "instance sim",
     0.93,
     "pass"
    ],
    [
     "soft",
     "Ignoring color tone, the scene content is identical in both images",
     "VQA",
     1.0,
     "pass"
    ],
    [
     "soft",
     "No quality degradation (blur/artifacts) relative to the source",
     "IQA",
     0.72,
     "val"
    ]
   ],
   "summary": "The sepia tone is applied, but the whole frame shifted and rescaled. Switch to Blink to see it."
  },
  "human": {
   "good": false,
   "why": "unedited content shifted"
  }
 },
 {
  "src": "static/img/cases/cur_scaleedit_00104_c001_000270_src.jpg",
  "edit": "static/img/cases/cur_scaleedit_00104_c001_000270_edit.jpg",
  "instr": "Remove the man wearing a hat and blue shirt from the image.",
  "dataset": "ScaleEdit",
  "vlm": {
   "score": 10,
   "keep": true,
   "why": "The rest of the scene (the orchard rows, lighting, and other trees) is preserved correctly."
  },
  "ours": {
   "score": 0.63,
   "keep": false,
   "checks": [
    [
     "GATE",
     "Precondition: the man wearing a hat and blue shirt is actually in the source image",
     "detect",
     0.98,
     "pass"
    ],
    [
     "GATE",
     "The man wearing a hat and blue shirt is no longer visible in the candidate",
     "VQA",
     1.0,
     "pass"
    ],
    [
     "GATE",
     "The region where the man stood was actually modified (no-op catcher)",
     "change map",
     0.84,
     "pass"
    ],
    [
     "GATE",
     "No pixel shift: unedited content stays in place",
     "alignment",
     0.0,
     "fail"
    ],
    [
     "GATE",
     "No zoom or rescale",
     "alignment",
     0.0,
     "fail"
    ],
    [
     "soft",
     "Little or no change outside the man's former region (orchard, grass, path preserved)",
     "change map",
     0.9,
     "val"
    ],
    [
     "soft",
     "No man (or stray copy of one) remains in the candidate",
     "count",
     1.0,
     "val"
    ],
    [
     "soft",
     "Edge structure of the orchard outside the man's box is preserved",
     "edge map",
     0.9,
     "val"
    ],
    [
     "soft",
     "The man's former area is filled with plausible orchard content, no person parts left",
     "VQA",
     1.0,
     "val"
    ],
    [
     "soft",
     "No quality degradation vs the source after inpainting",
     "IQA",
     0.58,
     "val"
    ]
   ],
   "summary": "The man is gone, but the orchard shifted and rescaled. Switch to Blink to see it."
  },
  "human": {
   "good": false,
   "why": "unedited content shifted"
  }
 },
 {
  "src": "static/img/cases/cur_scaleedit_00108_c000_000053_src.jpg",
  "edit": "static/img/cases/cur_scaleedit_00108_c000_000053_edit.jpg",
  "instr": "Remove the air conditioning unit on the wall above the shop.",
  "dataset": "ScaleEdit",
  "vlm": {
   "score": 10,
   "keep": true,
   "why": "The rest of the image (the shop, the hanging items, the sign, the merchandise) appears preserved without significant artifacts or changes in lighting/perspective. The removal is clean and looks natural."
  },
  "ours": {
   "score": 0.44,
   "keep": false,
   "checks": [
    [
     "GATE",
     "Source shows the air conditioning unit on the wall above the shop (instruction target exists)",
     "detect",
     1.0,
     "pass"
    ],
    [
     "GATE",
     "The air conditioning unit is no longer on the wall in the candidate",
     "VQA",
     0.97,
     "pass"
    ],
    [
     "GATE",
     "No pixel shift: unedited content stays in place",
     "alignment",
     0.0,
     "fail"
    ],
    [
     "GATE",
     "No zoom or rescale",
     "alignment",
     0.0,
     "fail"
    ],
    [
     "soft",
     "The area where the AC unit was actually changed (wall reconstructed)",
     "change map",
     0.55,
     "pass"
    ],
    [
     "soft",
     "Change stays local to the AC unit area; rest of the shop untouched",
     "change map",
     0.75,
     "val"
    ],
    [
     "soft",
     "Colour/tone of the scene outside the AC area unchanged",
     "region color",
     0.63,
     "pass"
    ],
    [
     "soft",
     "Edges/layout of the shop facade outside the AC area preserved",
     "edge map",
     0.61,
     "val"
    ],
    [
     "soft",
     "The wall where the unit was now looks like plain wooden planks (no hole, no white patch)",
     "VQA",
     1.0,
     "val"
    ],
    [
     "soft",
     "No overall quality degradation vs source",
     "IQA",
     0.74,
     "val"
    ]
   ],
   "summary": "The AC unit is gone, but the shop facade shifted. Switch to Blink to see it."
  },
  "human": {
   "good": false,
   "why": "unedited content shifted"
  }
 },
 {
  "src": "static/img/cases/cur_scaleedit_00074_c001_000256_src.jpg",
  "edit": "static/img/cases/cur_scaleedit_00074_c001_000256_edit.jpg",
  "instr": "Add a small, red, vintage-style mailbox on the right side of the building with the green shutters.",
  "dataset": "ScaleEdit",
  "vlm": {
   "score": 8,
   "keep": true,
   "why": "The rest of the image remains identical to the source. The lighting, shadows, and other architectural details are preserved."
  },
  "ours": {
   "score": 0.6,
   "keep": false,
   "checks": [
    [
     "GATE",
     "Source really shows a building with green shutters (the instruction's anchor)",
     "detect",
     1.0,
     "pass"
    ],
    [
     "GATE",
     "A small red mailbox was added",
     "VQA",
     1.0,
     "pass"
    ],
    [
     "GATE",
     "No pixel shift: unedited content stays in place",
     "alignment",
     0.0,
     "fail"
    ],
    [
     "GATE",
     "No zoom or rescale",
     "alignment",
     0.0,
     "fail"
    ],
    [
     "soft",
     "Exactly one mailbox (no stray duplicates)",
     "count",
     1.0,
     "pass"
    ],
    [
     "soft",
     "Mailbox is on the right side of the building with the green shutters",
     "VQA",
     0.88,
     "pass"
    ],
    [
     "soft",
     "Changes are confined to the mailbox area",
     "change map",
     1.0,
     "val"
    ],
    [
     "soft",
     "Building structure preserved outside the mailbox",
     "edge map",
     0.71,
     "val"
    ],
    [
     "soft",
     "No quality degradation vs source",
     "IQA",
     0.66,
     "val"
    ],
    [
     "soft",
     "No tone shift outside the edited object",
     "alignment",
     1.0,
     "val"
    ]
   ],
   "summary": "The mailbox is added, but the buildings shifted and rescaled. Switch to Blink to see it."
  },
  "human": {
   "good": false,
   "why": "unedited content shifted"
  }
 },
 {
  "src": "static/img/cases/cur_scaleedit_00065_c001_000232_src.jpg",
  "edit": "static/img/cases/cur_scaleedit_00065_c001_000232_edit.jpg",
  "instr": "Add a large, colorful hot air balloon floating in the sky to the left of the sign.",
  "dataset": "ScaleEdit",
  "vlm": {
   "score": 10,
   "keep": true,
   "why": "The rest of the image, including the people, the sign, the cyclist, and the background, remains unchanged and consistent with the source image."
  },
  "ours": {
   "score": 0.55,
   "keep": false,
   "checks": [
    [
     "GATE",
     "The 'Sommet du Ventoux' sign exists in the source (anchor for the edit)",
     "detect",
     0.87,
     "pass"
    ],
    [
     "GATE",
     "A hot air balloon is present in the candidate",
     "detect",
     0.96,
     "pass"
    ],
    [
     "GATE",
     "At most one hot air balloon (no stray copies)",
     "count",
     1.0,
     "pass"
    ],
    [
     "GATE",
     "No pixel shift: unedited content stays in place",
     "alignment",
     0.0,
     "fail"
    ],
    [
     "GATE",
     "No zoom or rescale",
     "alignment",
     0.0,
     "fail"
    ],
    [
     "soft",
     "The balloon is positioned to the left of the sign (0 if no balloon found)",
     "relation",
     1.0,
     "pass"
    ],
    [
     "soft",
     "The balloon is large, colorful and floating in the sky",
     "VQA",
     1.0,
     "pass"
    ],
    [
     "soft",
     "Changes are confined to the balloon region; rest of scene untouched",
     "change map",
     0.89,
     "pass"
    ],
    [
     "soft",
     "The sign is still present in the candidate",
     "detect",
     0.88,
     "pass"
    ],
    [
     "soft",
     "Scene structure preserved outside the balloon region",
     "edge map",
     1.0,
     "val"
    ],
    [
     "soft",
     "No tone shift outside the edited object",
     "alignment",
     1.0,
     "val"
    ]
   ],
   "summary": "The balloon is added, but the people and the sign moved. Switch to Blink to see it."
  },
  "human": {
   "good": false,
   "why": "unedited content shifted"
  }
 },
 {
  "src": "static/img/cases/cur_scaleedit_00095_c000_000161_src.jpg",
  "edit": "static/img/cases/cur_scaleedit_00095_c000_000161_edit.jpg",
  "instr": "Remove the train from the image.",
  "dataset": "ScaleEdit",
  "vlm": {
   "score": 9,
   "keep": true,
   "why": "There are no obvious artifacts or distortions in the area where the train was removed, and the rest of the image remains unchanged."
  },
  "ours": {
   "score": 0.38,
   "keep": false,
   "checks": [
    [
     "GATE",
     "Source contains the train named by the instruction",
     "detect",
     1.0,
     "pass"
    ],
    [
     "GATE",
     "The train's region in the source is substantially changed (inpainting) in the candidate",
     "change map",
     1.0,
     "pass"
    ],
    [
     "GATE",
     "VQA on the pair: the white train was removed",
     "VQA",
     1.0,
     "pass"
    ],
    [
     "GATE",
     "No pixel shift: unedited content stays in place",
     "alignment",
     0.0,
     "fail"
    ],
    [
     "GATE",
     "No zoom or rescale",
     "alignment",
     0.0,
     "fail"
    ],
    [
     "soft",
     "Changes are confined to the train region (train plus tracks behind it)",
     "change map",
     0.0,
     "fail"
    ],
    [
     "soft",
     "Edge structure outside the train region is preserved",
     "edge map",
     0.36,
     "fail"
    ],
    [
     "soft",
     "The yellow train in the background is preserved (not over-removed)",
     "instance sim",
     0.81,
     "pass"
    ],
    [
     "soft",
     "Colour/tone outside the train region is unchanged",
     "region color",
     0.48,
     "fail"
    ],
    [
     "soft",
     "No overall quality degradation vs source",
     "IQA",
     1.0,
     "val"
    ]
   ],
   "summary": "The train is gone, but changes spill outside it and the frame shifted. Switch to Blink to see it."
  },
  "human": {
   "good": false,
   "why": "unedited content shifted"
  }
 },
 {
  "src": "static/img/cases/cur_scaleedit_00026_c001_000277_src.jpg",
  "edit": "static/img/cases/cur_scaleedit_00026_c001_000277_edit.jpg",
  "instr": "Apply a vibrant and saturated color tone to enhance clarity and contrast.",
  "dataset": "ScaleEdit",
  "vlm": {
   "score": 9,
   "keep": true,
   "why": "The layout, objects, and composition remain unchanged, and there are no visible artifacts or distortions."
  },
  "ours": {
   "score": 0.29,
   "keep": false,
   "checks": [
    [
     "GATE",
     "Global color tone actually changed: mean CIEDE2000 between source and candidate over the whole image",
     "region color",
     0.19,
     "fail"
    ],
    [
     "GATE",
     "Comparative VQA: the edited image looks more vivid and saturated than the source",
     "VQA",
     0.97,
     "pass"
    ],
    [
     "GATE",
     "No pixel shift: unedited content stays in place",
     "alignment",
     0.0,
     "fail"
    ],
    [
     "GATE",
     "No zoom or rescale",
     "alignment",
     0.0,
     "fail"
    ],
    [
     "soft",
     "Direction of the tone change: desaturation extent should decrease (image becomes more saturated)",
     "extent",
     0.0,
     "val"
    ],
    [
     "soft",
     "Scene structure (object contours, layout) preserved despite the tone change",
     "edge map",
     1.0,
     "pass"
    ],
    [
     "soft",
     "Camera did not move (no rotation) between source and edited image",
     "relative_camera_pose",
     1.0,
     "pass"
    ],
    [
     "soft",
     "Same plates and dishes present in both images, nothing added or removed",
     "VQA",
     1.0,
     "pass"
    ],
    [
     "soft",
     "No quality degradation relative to source",
     "IQA",
     1.0,
     "val"
    ]
   ],
   "summary": "The colors are boosted, but the table and dishes shifted and rescaled. Switch to Blink to see it."
  },
  "human": {
   "good": false,
   "why": "unedited content shifted"
  }
 },
 {
  "src": "static/img/cases/cur_scaleedit_00199_c000_000005_src.jpg",
  "edit": "static/img/cases/cur_scaleedit_00199_c000_000005_edit.jpg",
  "instr": "Change the color of the brick building to light gray.",
  "dataset": "ScaleEdit",
  "vlm": {
   "score": 9,
   "keep": true,
   "why": "In the edited image, the red brick walls have been successfully changed to a light gray/white color. The rest of the scene, including the glass tower, landscaping, and sky, remains consistent with the source image."
  },
  "ours": {
   "score": 0.13,
   "keep": false,
   "checks": [
    [
     "GATE",
     "Source actually contains the brick building named by the instruction",
     "detect",
     0.68,
     "pass"
    ],
    [
     "GATE",
     "Left brick wing of the building is now light (high L) in the candidate",
     "region color",
     0.11,
     "fail"
    ],
    [
     "GATE",
     "Right brick wing of the building is now light (high L) in the candidate",
     "region color",
     0.46,
     "pass"
    ],
    [
     "GATE",
     "No pixel shift: unedited content stays in place",
     "alignment",
     null,
     "fail"
    ],
    [
     "GATE",
     "No zoom or rescale",
     "alignment",
     null,
     "fail"
    ],
    [
     "soft",
     "Recoloured brick is gray (low chroma), not a light tint of another hue",
     "region color",
     1.0,
     "pass"
    ],
    [
     "soft",
     "Change is confined to the brick wings; glass tower, trees, sky, paving untouched",
     "change map",
     0.0,
     "val"
    ],
    [
     "soft",
     "Brick facade structure/edges preserved after recolour",
     "edge map",
     0.0,
     "val"
    ],
    [
     "soft",
     "Sky colour unchanged (no global cast)",
     "region color",
     0.9,
     "pass"
    ],
    [
     "soft",
     "Foreground tree in front of the left wing not recoloured",
     "region color",
     0.17,
     "fail"
    ],
    [
     "soft",
     "Red brick paving (not a building) keeps its colour",
     "region color",
     0.63,
     "pass"
    ],
    [
     "soft",
     "No quality degradation vs source",
     "IQA",
     0.91,
     "pass"
    ],
    [
     "soft",
     "No tone shift outside the edited object",
     "alignment",
     0.12,
     "val"
    ]
   ],
   "summary": "The left wing is still brick-colored, the trees changed, and the frame shifted."
  },
  "human": {
   "good": false,
   "why": "unedited content shifted"
  }
 },
 {
  "src": "static/img/cases/cur_conceptedit_00051_c001_000264_src.jpg",
  "edit": "static/img/cases/cur_conceptedit_00051_c001_000264_edit.jpg",
  "instr": "Change the woman's facial expression to look surprised.",
  "dataset": "ConceptEdit",
  "vlm": {
   "score": 10,
   "keep": true,
   "why": "The edit is localized to the face and looks natural without obvious artifacts."
  },
  "ours": {
   "score": 0.04,
   "keep": false,
   "checks": [
    [
     "GATE",
     "The woman's (left painter) facial expression changed to look surprised",
     "VQA",
     1.0,
     "pass"
    ],
    [
     "GATE",
     "The woman is the same person (identity preserved despite expression change)",
     "face identity",
     0.0,
     "fail"
    ],
    [
     "GATE",
     "No pixel shift: unedited content stays in place",
     "alignment",
     1.0,
     "pass"
    ],
    [
     "GATE",
     "No zoom or rescale",
     "alignment",
     1.0,
     "pass"
    ],
    [
     "soft",
     "The man on the right is the same person and unaltered",
     "face identity",
     1.0,
     "pass"
    ],
    [
     "soft",
     "Changes confined to the woman's head; canvas, easel, man and background unchanged",
     "change map",
     1.0,
     "val"
    ],
    [
     "soft",
     "Detected change is concentrated in the woman's face region (no-op catcher)",
     "change map",
     0.08,
     "val"
    ],
    [
     "soft",
     "Scene edge structure preserved everywhere except the woman's head",
     "edge map",
     1.0,
     "val"
    ],
    [
     "soft",
     "No quality degradation or artifacts vs source",
     "IQA",
     1.0,
     "val"
    ]
   ],
   "summary": "The expression is surprised, but the woman's identity changed."
  },
  "human": {
   "good": false,
   "why": "unintended content change"
  }
 },
 {
  "src": "static/img/cases/cur_conceptedit_00419_c000_000101_src.jpg",
  "edit": "static/img/cases/cur_conceptedit_00419_c000_000101_edit.jpg",
  "instr": "Add a small wooden side table next to the shelves.",
  "dataset": "ConceptEdit",
  "vlm": {
   "score": 6,
   "keep": false,
   "why": "However, the table is not “small” relative to the scene; it appears quite large and bulky … making it look like a pasted-on object rather than a natural part of the environment."
  },
  "ours": {
   "score": 0.58,
   "keep": true,
   "checks": [
    [
     "GATE",
     "A small wooden side table is present next to the shelves in the candidate",
     "VQA",
     1.0,
     "pass"
    ],
    [
     "GATE",
     "No pixel shift: unedited content stays in place",
     "alignment",
     1.0,
     "pass"
    ],
    [
     "GATE",
     "No zoom or rescale",
     "alignment",
     1.0,
     "pass"
    ],
    [
     "soft",
     "The image actually changed in the region where the new table is (no-op catcher)",
     "change map",
     0.35,
     "fail"
    ],
    [
     "soft",
     "Little or no change outside the added table region",
     "change map",
     1.0,
     "pass"
    ],
    [
     "soft",
     "At most one wooden side table is added (no stray copies)",
     "count",
     1.0,
     "pass"
    ],
    [
     "soft",
     "Colour/tone of the scene outside the added table is preserved",
     "region color",
     0.71,
     "pass"
    ],
    [
     "soft",
     "Edges/structure of the scene outside the added table are preserved",
     "edge map",
     1.0,
     "pass"
    ],
    [
     "soft",
     "No overall quality degradation vs source",
     "IQA",
     1.0,
     "val"
    ],
    [
     "soft",
     "No tone shift outside the edited object",
     "alignment",
     0.88,
     "val"
    ]
   ],
   "summary": "A wooden side table is added next to the shelves, and the vases, shelves and hand stay in place: every gate passes."
  },
  "human": {
   "good": true,
   "why": ""
  }
 },
 {
  "src": "static/img/cases/cur_conceptedit_00193_c000_000187_src.jpg",
  "edit": "static/img/cases/cur_conceptedit_00193_c000_000187_edit.jpg",
  "instr": "Transform the landscape into a futuristic cyberpunk scene.",
  "dataset": "ConceptEdit",
  "vlm": {
   "score": 4,
   "keep": false,
   "why": "The edited image also significantly alters the subjects (the two people), changing their clothing to futuristic armor/suits … Therefore, it fails the preservation criteria."
  },
  "ours": {
   "score": 0.97,
   "keep": true,
   "checks": [
    [
     "GATE",
     "The candidate looks like a futuristic cyberpunk scene (neon colors, sci-fi atmosphere)",
     "VQA",
     1.0,
     "pass"
    ],
    [
     "GATE",
     "No pixel shift: unedited content stays in place",
     "alignment",
     1.0,
     "pass"
    ],
    [
     "GATE",
     "No zoom or rescale",
     "alignment",
     1.0,
     "pass"
    ],
    [
     "soft",
     "SigLIP match of the candidate against a cyberpunk description (higher = more cyberpunk)",
     "SigLIP",
     1.0,
     "val"
    ],
    [
     "soft",
     "Neon-colored lighting / glowing elements present, the hallmark of cyberpunk",
     "VQA",
     1.0,
     "val"
    ],
    [
     "soft",
     "The two people from the source are still present in the candidate",
     "count",
     1.0,
     "pass"
    ],
    [
     "soft",
     "The original composition (two people walking on a path through rolling hills) is still visible",
     "VQA",
     1.0,
     "pass"
    ],
    [
     "soft",
     "No major quality degradation relative to the source",
     "IQA",
     0.81,
     "val"
    ]
   ],
   "summary": "Cyberpunk style is applied, while both people, the path and the hills are kept."
  },
  "human": {
   "good": true,
   "why": ""
  }
 },
 {
  "src": "static/img/cases/cur_nhr_edit_00054_c037_007415_src.jpg",
  "edit": "static/img/cases/cur_nhr_edit_00054_c037_007415_edit.jpg",
  "instr": "Add a pair of safety goggles near the vice and eliminate the measuring tape.",
  "dataset": "NHR-Edit",
  "vlm": {
   "score": 2,
   "keep": false,
   "why": "In the edited image, this yellow tape is still clearly visible in the same location. The instruction to “eliminate” it was not followed."
  },
  "ours": {
   "score": 0.78,
   "keep": true,
   "checks": [
    [
     "GATE",
     "Source really contains the measuring tape (premise of the removal instruction)",
     "detect",
     1.0,
     "pass"
    ],
    [
     "GATE",
     "The yellow measuring tape is removed from the workbench",
     "VQA",
     1.0,
     "pass"
    ],
    [
     "GATE",
     "A pair of safety goggles was added to the scene",
     "count",
     1.0,
     "pass"
    ],
    [
     "GATE",
     "No pixel shift: unedited content stays in place",
     "alignment",
     1.0,
     "pass"
    ],
    [
     "GATE",
     "No zoom or rescale",
     "alignment",
     1.0,
     "pass"
    ],
    [
     "soft",
     "No stray duplicate copies of the goggles (at most one pair)",
     "count",
     1.0,
     "pass"
    ],
    [
     "soft",
     "The goggles are placed near the bench vise",
     "relation",
     0.0,
     "val"
    ],
    [
     "soft",
     "Changes stay local to the tape/vise area; rest of the scene unchanged",
     "change map",
     0.43,
     "val"
    ],
    [
     "soft",
     "Structure outside the edit region preserved (drill, wood, bucket, hammers, background)",
     "edge map",
     1.0,
     "val"
    ],
    [
     "soft",
     "The bench vise itself is unchanged (same instance)",
     "instance sim",
     1.0,
     "pass"
    ],
    [
     "soft",
     "No overall quality degradation vs source",
     "IQA",
     0.99,
     "val"
    ]
   ],
   "summary": "The tape is removed, goggles are added, and the vise is unchanged."
  },
  "human": {
   "good": true,
   "why": ""
  }
 },
 {
  "src": "static/img/cases/cur_conceptedit_00342_c000_000018_src.jpg",
  "edit": "static/img/cases/cur_conceptedit_00342_c000_000018_edit.jpg",
  "instr": "Replace the garden background with a mystical crystal cave environment.",
  "dataset": "ConceptEdit",
  "vlm": {
   "score": 6,
   "keep": false,
   "why": "The edited flower is a deeper, cooler blue. This suggests the foreground was re-rendered or heavily color-graded, not just composited."
  },
  "ours": {
   "score": 0.63,
   "keep": true,
   "checks": [
    [
     "GATE",
     "Source background is a garden (the object being replaced must exist in src)",
     "VQA",
     1.0,
     "pass"
    ],
    [
     "GATE",
     "Background is now a mystical crystal cave",
     "VQA",
     1.0,
     "pass"
    ],
    [
     "GATE",
     "The blue peony flower is the same instance (appearance/identity)",
     "instance sim",
     0.82,
     "pass"
    ],
    [
     "GATE",
     "No pixel shift: unedited content stays in place",
     "alignment",
     1.0,
     "pass"
    ],
    [
     "GATE",
     "No zoom or rescale",
     "alignment",
     1.0,
     "pass"
    ],
    [
     "soft",
     "Most of the background region actually changed",
     "change map",
     1.0,
     "pass"
    ],
    [
     "soft",
     "The orange butterfly is still perched on the flower",
     "VQA",
     1.0,
     "pass"
    ],
    [
     "soft",
     "Flower colour unchanged (still blue)",
     "region color",
     0.01,
     "fail"
    ],
    [
     "soft",
     "Change stays in the background; foreground flower/butterfly/leaves untouched",
     "change map",
     0.0,
     "val"
    ],
    [
     "soft",
     "No quality degradation vs source",
     "IQA",
     0.93,
     "val"
    ],
    [
     "soft",
     "No tone shift outside the edited object",
     "alignment",
     0.0,
     "val"
    ]
   ],
   "summary": "The cave background and the same flower and butterfly pass every gate. The tone shift only lowers the soft score."
  },
  "human": {
   "good": true,
   "why": ""
  }
 },
 {
  "src": "static/img/cases/cur_scaleedit_00050_c001_000219_src.jpg",
  "edit": "static/img/cases/cur_scaleedit_00050_c001_000219_edit.jpg",
  "instr": "Replace the sky in the background with a starry night scene.",
  "dataset": "ScaleEdit",
  "vlm": {
   "score": 6,
   "keep": false,
   "why": "The darkening of the building is a significant change to the “tone and lighting outside the edit”. Therefore, it should be discarded"
  },
  "ours": {
   "score": 0.58,
   "keep": true,
   "checks": [
    [
     "GATE",
     "Source has a background sky (edit target exists)",
     "VQA",
     1.0,
     "pass"
    ],
    [
     "GATE",
     "Candidate sky is a dark starry night sky",
     "VQA",
     1.0,
     "pass"
    ],
    [
     "GATE",
     "No pixel shift: unedited content stays in place",
     "alignment",
     1.0,
     "pass"
    ],
    [
     "GATE",
     "No zoom or rescale",
     "alignment",
     1.0,
     "pass"
    ],
    [
     "soft",
     "Sky region color changed dramatically (day blue -> night)",
     "region color",
     1.0,
     "pass"
    ],
    [
     "soft",
     "Candidate sky is dark (night)",
     "region color",
     1.0,
     "pass"
    ],
    [
     "soft",
     "Museum building is the same instance (identity/appearance preserved)",
     "instance sim",
     0.64,
     "pass"
    ],
    [
     "soft",
     "Change confined to sky region; rest of scene unchanged",
     "change map",
     0.0,
     "fail"
    ],
    [
     "soft",
     "Building structure/contours preserved",
     "edge map",
     0.64,
     "fail"
    ],
    [
     "soft",
     "No quality degradation vs source",
     "IQA",
     0.27,
     "val"
    ]
   ],
   "summary": "Starry sky is in place and the museum is the same building. Night relighting only lowers soft checks."
  },
  "human": {
   "good": true,
   "why": ""
  }
 },
 {
  "src": "static/img/cases/cur_nhr_edit_00036_c006_001228_src.jpg",
  "edit": "static/img/cases/cur_nhr_edit_00036_c006_001228_edit.jpg",
  "instr": "Add a lone glowing firefly above the reeds at right.",
  "dataset": "NHR-Edit",
  "vlm": {
   "score": 4,
   "keep": false,
   "why": "It is definitely not “above the reeds”. It's above the water/open space. This is a failure of spatial instruction following."
  },
  "ours": {
   "score": 0.99,
   "keep": true,
   "checks": [
    [
     "GATE",
     "Source has reeds at right",
     "VQA",
     1.0,
     "pass"
    ],
    [
     "GATE",
     "A glowing firefly was added in the sky above the reeds at right",
     "VQA",
     1.0,
     "pass"
    ],
    [
     "GATE",
     "No pixel shift: unedited content stays in place",
     "alignment",
     1.0,
     "pass"
    ],
    [
     "GATE",
     "No zoom or rescale",
     "alignment",
     1.0,
     "pass"
    ],
    [
     "soft",
     "At most one firefly added (no stray copies)",
     "count",
     1.0,
     "pass"
    ],
    [
     "soft",
     "The firefly is positioned above the reeds (neutral when the small firefly is undetectable)",
     "relation",
     1.0,
     "val"
    ],
    [
     "soft",
     "Changes confined to the upper-right sky region",
     "change map",
     0.88,
     "pass"
    ],
    [
     "soft",
     "Something actually changed in the sky above the reeds (no-op catcher)",
     "change map",
     1.0,
     "val"
    ],
    [
     "soft",
     "The heron is unchanged",
     "instance sim",
     1.0,
     "pass"
    ],
    [
     "soft",
     "The turtle is unchanged",
     "instance sim",
     1.0,
     "pass"
    ],
    [
     "soft",
     "No quality degradation vs source",
     "IQA",
     1.0,
     "val"
    ]
   ],
   "summary": "A single firefly is added at right, and the heron and turtle are unchanged."
  },
  "human": {
   "good": true,
   "why": ""
  }
 },
 {
  "src": "static/img/cases/cur_conceptedit_00397_c000_000019_src.jpg",
  "edit": "static/img/cases/cur_conceptedit_00397_c000_000019_edit.jpg",
  "instr": "Transform this industrial scene into a dramatic, cinematic movie poster featuring the group of workers.",
  "dataset": "ConceptEdit",
  "vlm": {
   "score": 4,
   "keep": false,
   "why": "Because the text is malformed and illegible, it fails the quality check."
  },
  "ours": {
   "score": 0.86,
   "keep": true,
   "checks": [
    [
     "GATE",
     "The whole image was actually re-styled into a poster (no-op catcher): fraction of the image changed vs source",
     "change map",
     1.0,
     "pass"
    ],
    [
     "GATE",
     "The group of workers is still featured in the poster (detectable workers remain)",
     "count",
     1.0,
     "pass"
    ],
    [
     "soft",
     "The industrial plant with smoke is still visible in the background",
     "VQA",
     1.0,
     "pass"
    ],
    [
     "soft",
     "Scene layout and object contours survive the cinematic re-render (tone-insensitive structure)",
     "edge map",
     0.58,
     "val"
    ],
    [
     "soft",
     "CLIP match to a dramatic cinematic movie poster description (higher = more poster-like)",
     "SigLIP",
     1.0,
     "val"
    ]
   ],
   "summary": "A cinematic poster that still features the workers and the plant: all gates pass."
  },
  "human": {
   "good": true,
   "why": ""
  }
 },
 {
  "src": "static/img/cases/cur_conceptedit_00063_c000_000191_src.jpg",
  "edit": "static/img/cases/cur_conceptedit_00063_c000_000191_edit.jpg",
  "instr": "Change the color of the glowing gradient bar on the phone screen to a solid bright yellow.",
  "dataset": "ConceptEdit",
  "vlm": {
   "score": 4,
   "keep": false,
   "why": "Because the edit affected the lighting on the hands (a part of the image not mentioned in the instruction), it fails the preservation criterion."
  },
  "ours": {
   "score": 0.56,
   "keep": true,
   "checks": [
    [
     "GATE",
     "Source actually shows a glowing gradient bar on the phone screen (as the instruction names it)",
     "VQA",
     1.0,
     "pass"
    ],
    [
     "GATE",
     "The bar on the phone screen is now a solid bright yellow (not a rainbow gradient)",
     "VQA",
     1.0,
     "pass"
    ],
    [
     "soft",
     "Mean color of the bar region changed substantially (gradient -> yellow)",
     "region color",
     1.0,
     "pass"
    ],
    [
     "soft",
     "Changes are confined to the bar and its glow (plus fingertip glow); rest of image unchanged",
     "change map",
     0.0,
     "fail"
    ],
    [
     "soft",
     "Edges/layout of the whole scene (hands, phone, background) preserved",
     "edge map",
     0.41,
     "pass"
    ],
    [
     "soft",
     "The hand is the same instance (not redrawn/replaced)",
     "instance sim",
     1.0,
     "pass"
    ],
    [
     "soft",
     "No quality degradation vs source",
     "IQA",
     0.82,
     "pass"
    ]
   ],
   "summary": "The bar is solid yellow and the hand is the same. The fingertip glow only lowers the locality check."
  },
  "human": {
   "good": true,
   "why": ""
  }
 }
];
