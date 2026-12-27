# Example possibility card

This is one complete, source-backed card that follows the [card schema](schema.md) and the `Possibility` type in `src/data.ts`. Use it as a model for a New possibility issue or a catalogue pull request. It is an example only: it is not in `CATALOGUE.md` and the app does not show it.

```ts
{
  id: "meter-camera-reader",
  title: "Read an old utility meter with a camera",
  subtitle:
    "Turn the dial or digits of a water, gas or power meter into numbers you can log.",
  description:
    "A small ESP32-CAM board photographs the meter at set intervals and runs small on-device models to read the digits and dials. The AI-on-the-edge-device project documents this path and can send readings to MQTT, Home Assistant, InfluxDB or a REST API. Whether it works for you depends on the exact board, camera and meter.",
  category: "Home",
  icon: "camera",
  gradient: "cyan",
  feasibility: "Model-dependent",
  difficulty: "Intermediate",
  time: "Half day for a first reading",
  cost: "Free firmware; an ESP32-CAM board, microSD card, USB-serial adapter and 5 V supply are required",
  tags: [
    "meter",
    "water meter",
    "gas meter",
    "esp32",
    "esp32-cam",
    "ocr",
    "home assistant",
    "mqtt",
  ],
  worksWith: [
    "ESP32-CAM boards with an OV2640 camera and at least 4 MB of working PSRAM",
    "Meters with visible digits or analogue dials",
    "Home Assistant, MQTT, InfluxDB 1 or 2, or the device's REST API",
  ],
  requirements: [
    "ESP32-CAM with an OV2640 camera and a microSD slot (check the PSRAM chip against the project's hardware compatibility list)",
    "microSD card formatted as FAT32 with a single MBR partition (not exFAT)",
    "5 V supply of at least 500 mA near the meter",
    "USB-serial adapter for the first flash, and Edge or Chrome for the web installer",
    "Wi-Fi coverage at the meter location",
  ],
  steps: [
    "Check the board's PSRAM and camera markings against the hardware compatibility list. Some boards sold as 4 MB only have 2 MB.",
    "Flash the firmware with the project's web installer, or with esptool using the files from the releases page.",
    "Prepare the microSD card as described in the installation guide and enter your Wi-Fi details.",
    "Mount the camera in front of the meter, adjust the focus and keep the lighting steady.",
    "Follow the initial setup to set the reference image, alignment marks and reading regions.",
    "Compare the readings with the meter by hand for several days before you rely on them.",
  ],
  limitations: [
    "Not tested by the contributor of this card. Compatibility comes from the project's own documentation.",
    "Board labels can be wrong, and some PSRAM chips and camera modules are listed as not working.",
    "Glare, condensation, dirt or a moved camera can produce wrong readings.",
    "Do not open, modify or remove a utility-owned meter. Mount the camera without touching the meter seal.",
    "The project's Dual Use License allows private, non-commercial use only. Commercial use needs a separate licence from the author.",
  ],
  sources: [
    {
      label: "AI-on-the-edge-device",
      url: "https://github.com/jomjol/AI-on-the-edge-device",
      kind: "Existing project",
    },
    {
      label: "AI-on-the-edge-device hardware compatibility",
      url: "https://jomjol.github.io/AI-on-the-edge-device-docs/Hardware-Compatibility/",
      kind: "Official documentation",
    },
    {
      label: "AI-on-the-edge-device installation",
      url: "https://jomjol.github.io/AI-on-the-edge-device-docs/Installation/",
      kind: "Official documentation",
    },
    {
      label: "AI-on-the-edge-device licence",
      url: "https://github.com/jomjol/AI-on-the-edge-device/blob/main/Licence.md",
      kind: "Official documentation",
    },
    {
      label: "AI-on-the-edge-device web installer",
      url: "https://jomjol.github.io/AI-on-the-edge-device/",
      kind: "Official documentation",
    },
  ],
  proofStatus: "Needs device verification",
},
```

## What the example shows

| Part of the card       | Fields                                     | What it demonstrates                                                                                 |
| ---------------------- | ------------------------------------------ | ---------------------------------------------------------------------------------------------------- |
| User outcome           | `title`, `subtitle`, `description`         | A concrete result, and a plain statement that success depends on the hardware                        |
| Feasibility            | `feasibility: "Model-dependent"`           | The label matches the evidence: the path is documented, but the exact board and meter matter         |
| Compatibility details  | `worksWith`, `requirements`                | Named board, camera, memory, SD card format, power supply and browser requirements from the sources  |
| Steps                  | `steps`                                    | Ordered steps that start with a compatibility check and end with a manual comparison                 |
| Limitations and safety | `limitations`                              | Known failure causes, a safety note, the licence condition, and that the contributor did not test it |
| Source attribution     | `sources`                                  | The original project and its own documentation, each with a source kind                              |
| Verification status    | `proofStatus: "Needs device verification"` | No claim that the exact setup was confirmed                                                          |

All facts are summarised from the linked sources, read on 2026-12-28. Compatibility details change between releases, so record the date you read yours.

## Test evidence

The schema has no field for test results. Put them in the issue or pull request description, one row per setup you actually tried:

| Board and memory | Camera | Firmware | Meter | Date | Result |
| ---------------- | ------ | -------- | ----- | ---- | ------ |
| Not tested       | -      | -        | -     | -    | -      |

Nobody built this device for the example, so the table says `Not tested`.

## Verification status

This card does not claim independent verification. Its sources are the project that built the device and that project's own documentation. That is why `proofStatus` is `Needs device verification`, the first limitation says the contributor did not test it, and the test evidence table says `Not tested`.

If you did test a card, say exactly what you tested. A test on one board and one meter does not confirm other boards or meters.
