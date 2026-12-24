export type Category =
  "All" | "Devices" | "Computers" | "Home" | "Makers" | "Creative";
export type Feasibility =
  "Feasible" | "AI-assisted" | "AI not needed" | "Model-dependent";

export interface Source {
  label: string;
  url: string;
  kind:
    "Official documentation" | "Existing project" | "Competitor / prior art";
}

export interface Possibility {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: Exclude<Category, "All">;
  icon: string;
  gradient: string;
  feasibility: Feasibility;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  time: string;
  cost: string;
  tags: string[];
  worksWith: string[];
  requirements: string[];
  steps: string[];
  limitations: string[];
  sources: Source[];
  proofStatus: "Documented path" | "Custom build" | "Needs device verification";
}

export const categories: Category[] = [
  "All",
  "Devices",
  "Computers",
  "Home",
  "Makers",
  "Creative",
];

export const possibilities: Possibility[] = [
  {
    id: "tv-voice",
    title: "Give your TV a voice assistant",
    subtitle: "Make compatible TVs part of a voice-controlled home setup.",
    description:
      "Use a supported media device or home-automation host to connect voice commands with media and smart-home actions. The TV itself does not magically become AI-capable: compatibility depends on its operating system, network, and the hardware running the assistant.",
    category: "Devices",
    icon: "tv",
    gradient: "violet",
    feasibility: "Model-dependent",
    difficulty: "Intermediate",
    time: "2–4 hours",
    cost: "Free software; compatible hardware may be required",
    tags: [
      "television",
      "tv",
      "voice",
      "home assistant",
      "media",
      "android tv",
    ],
    worksWith: [
      "Android TV / Google TV devices with supported control paths",
      "A separate computer or home-automation host",
      "Network-connected media players",
    ],
    requirements: [
      "Exact TV make, model and operating-system version",
      "A computer or supported Home Assistant host",
      "Microphone / speaker path if using voice",
      "Local network access",
    ],
    steps: [
      "Identify the exact TV model and operating-system version. Similar model names can have different capabilities.",
      "Choose the control path: a supported Home Assistant integration, an Android Debug Bridge workflow, or a compatible media-player integration.",
      "Set up Home Assistant and verify that the TV or media player is visible as an entity.",
      "Add a voice pipeline. For a local route, select compatible speech-to-text and text-to-speech components.",
      "Expose only the specific actions you want the assistant to control. Start with read-only status checks.",
      "Test volume, playback and app-launch actions individually. Keep a recovery path before changing TV settings or packages.",
    ],
    limitations: [
      "Exact compatibility cannot be confirmed without the TV model and firmware.",
      "Some integrations control media playback but cannot inspect or change every TV setting.",
      "Local voice processing needs suitable hardware and may be slower on low-powered devices.",
    ],
    sources: [
      {
        label: "Home Assistant Assist",
        url: "https://www.home-assistant.io/voice_control/",
        kind: "Official documentation",
      },
      {
        label: "Home Assistant local voice setup",
        url: "https://www.home-assistant.io/voice_control/voice_remote_local_assistant",
        kind: "Official documentation",
      },
      {
        label: "Deviceways: AI + device projects",
        url: "https://deviceways.org/ai",
        kind: "Competitor / prior art",
      },
    ],
    proofStatus: "Needs device verification",
  },
  {
    id: "local-voice",
    title: "Build a private, local voice assistant",
    subtitle:
      "Talk to your home setup without sending every voice request to a cloud service.",
    description:
      "Create a voice pipeline with local speech recognition, a conversation agent and local speech output. Home Assistant documents a fully local path, but the exact components and performance depend on your host hardware and language.",
    category: "Home",
    icon: "mic",
    gradient: "cyan",
    feasibility: "Feasible",
    difficulty: "Intermediate",
    time: "2–5 hours",
    cost: "Free software; microphone and speaker may be needed",
    tags: [
      "voice",
      "offline",
      "local ai",
      "home assistant",
      "privacy",
      "microphone",
    ],
    worksWith: [
      "A supported Home Assistant installation",
      "A computer or supported voice hardware",
      "Local speech-to-text and text-to-speech components",
    ],
    requirements: [
      "Home Assistant host",
      "Microphone and speaker or compatible phone",
      "Adequate compute for the chosen local speech models",
    ],
    steps: [
      "Install Home Assistant on supported hardware.",
      "Open the Assist voice-control configuration.",
      "Choose local speech-to-text and text-to-speech integrations.",
      "Connect a conversation agent and configure its language.",
      "Start with a small set of harmless commands and test transcription quality.",
      "Keep device-control permissions restricted to explicitly exposed entities.",
    ],
    limitations: [
      "A local pipeline is not automatically fast on every computer.",
      "Language coverage varies by component.",
      "The assistant should not control safety-critical devices without additional safeguards.",
    ],
    sources: [
      {
        label: "Fully local voice assistant guide",
        url: "https://www.home-assistant.io/voice_control/voice_remote_local_assistant",
        kind: "Official documentation",
      },
      {
        label: "Home Assistant Assist",
        url: "https://www.home-assistant.io/voice_control/",
        kind: "Official documentation",
      },
    ],
    proofStatus: "Documented path",
  },
  {
    id: "ollama-home",
    title: "Run a local AI model for home automation",
    subtitle:
      "Let a locally hosted model interpret requests for approved home actions.",
    description:
      "Home Assistant has an official Ollama integration. A local model can act as a conversation agent and use explicitly exposed device-control tools. This is a documented integration, not a guarantee that every small model will use tools correctly.",
    category: "Home",
    icon: "house",
    gradient: "green",
    feasibility: "Feasible",
    difficulty: "Intermediate",
    time: "1–3 hours after Home Assistant is installed",
    cost: "Free software; hardware and electricity costs vary",
    tags: ["ollama", "local model", "home assistant", "automation", "privacy"],
    worksWith: [
      "Home Assistant",
      "A computer running Ollama",
      "Models that support tool use",
    ],
    requirements: [
      "Home Assistant installation",
      "Ollama server reachable on the local network",
      "A model with tool-calling support",
      "Explicitly selected entities to expose",
    ],
    steps: [
      "Install Ollama on a suitable computer.",
      "Download a model that supports tool use and confirm it runs acceptably.",
      "Make the Ollama server reachable from the Home Assistant host on your trusted local network.",
      "Add the official Ollama integration in Home Assistant.",
      "Create a conversation agent and enable device control only for selected entities.",
      "Test read-only questions first, then add low-risk actions with explicit confirmation.",
    ],
    limitations: [
      "Smaller local models can make mistakes or fail to call tools reliably.",
      "Do not expose every device or safety-critical control.",
      "Network configuration and model performance depend on your hardware.",
    ],
    sources: [
      {
        label: "Official Home Assistant + Ollama integration",
        url: "https://www.home-assistant.io/integrations/ollama",
        kind: "Official documentation",
      },
      {
        label: "Ollama for macOS",
        url: "https://ollama.com/download/mac",
        kind: "Official documentation",
      },
    ],
    proofStatus: "Documented path",
  },
  {
    id: "usb-library",
    title: "Turn a USB drive into a portable knowledge library",
    subtitle:
      "Search your documents by meaning instead of remembering filenames.",
    description:
      "Build a local document index from files on a USB drive. A computer runs the model and search index; the USB drive stores the source files and can carry the library between compatible computers. This is a custom build, not a plug-and-play AI feature of the USB stick.",
    category: "Computers",
    icon: "usb",
    gradient: "amber",
    feasibility: "AI-assisted",
    difficulty: "Intermediate",
    time: "3–6 hours for a basic prototype",
    cost: "Free software; host computer required",
    tags: [
      "pendrive",
      "usb",
      "documents",
      "offline",
      "local ai",
      "search",
      "rag",
    ],
    worksWith: [
      "USB storage formatted for the host operating systems",
      "A computer that runs the indexing and model software",
      "Text-based documents such as PDF, TXT and Markdown",
    ],
    requirements: [
      "USB drive with enough free space",
      "Computer to run the model and index",
      "Local model runtime or another inference option",
      "Document extraction and search software",
    ],
    steps: [
      "Choose a test folder containing non-sensitive sample documents.",
      "Copy or select the USB folder as the source; do not modify originals.",
      "Extract text and metadata into a separate index.",
      "Create local embeddings and store them on the host or USB drive.",
      "Run semantic search and show the source file and matching passage for every result.",
      "Test with questions whose answers are known, including questions absent from the collection.",
    ],
    limitations: [
      "The USB drive alone does not run a language model; a host computer is required.",
      "Scanned PDFs may need OCR.",
      "An index can become stale when files change, so the app must detect and rebuild changed files.",
      "Never present an answer without linking it to the source passages.",
    ],
    sources: [
      {
        label: "Ollama local model runtime",
        url: "https://ollama.com/download/mac",
        kind: "Official documentation",
      },
      {
        label: "Ollama documentation",
        url: "https://docs.ollama.com/",
        kind: "Official documentation",
      },
    ],
    proofStatus: "Custom build",
  },
  {
    id: "laptop-cleanup",
    title: "Create a safer laptop cleanup assistant",
    subtitle:
      "Understand storage, find cleanup candidates and preview actions before anything is deleted.",
    description:
      "This is deliberately classified as AI-assisted, not an AI cleaning breakthrough. Existing tools already find duplicates and clean caches. AI can explain findings and propose a safe plan, while deterministic tools perform the scan and the user approves every change.",
    category: "Computers",
    icon: "laptop",
    gradient: "blue",
    feasibility: "AI-assisted",
    difficulty: "Beginner",
    time: "1–2 hours to assemble a workflow",
    cost: "Free tools",
    tags: ["laptop", "cleanup", "storage", "duplicates", "privacy", "computer"],
    worksWith: [
      "Windows and Linux for BleachBit",
      "macOS, Windows and Linux for Czkawka/Krokiet",
      "A user reviewing the proposed cleanup",
    ],
    requirements: [
      "A computer with storage usage to inspect",
      "Backup for important files",
      "Cleanup tools from their official sources",
    ],
    steps: [
      "Inspect storage usage using the operating system tools.",
      "Use Czkawka/Krokiet to identify duplicate or similar files; review results before removal.",
      "Use BleachBit only for the cleaner categories you understand; preview before cleaning.",
      "Ask the assistant to explain the report and prioritise low-risk candidates.",
      "Move selected personal files to a temporary review folder instead of permanently deleting them.",
      "Verify that required apps and files still work before emptying trash.",
    ],
    limitations: [
      "AI is not required for duplicate detection or cache cleaning.",
      "No tool can safely infer that every large or old file is unnecessary.",
      "BleachBit supports Windows and Linux; Czkawka/Krokiet has broader platform support.",
    ],
    sources: [
      {
        label: "Czkawka repository",
        url: "https://github.com/qarmin/czkawka",
        kind: "Existing project",
      },
      {
        label: "BleachBit official features",
        url: "https://www.bleachbit.org/features",
        kind: "Official documentation",
      },
      {
        label: "BleachBit documentation",
        url: "https://docs.bleachbit.org/",
        kind: "Official documentation",
      },
    ],
    proofStatus: "Documented path",
  },
  {
    id: "old-laptop-server",
    title: "Turn an old laptop into a local AI lab",
    subtitle:
      "Reuse hardware for private experiments, local models and self-hosted tools.",
    description:
      "A spare laptop can host local models and other self-hosted applications if its CPU, RAM, storage and thermal condition are adequate. The guide should recommend modest workloads and explain when a cloud service or a more capable machine is more realistic.",
    category: "Makers",
    icon: "server",
    gradient: "pink",
    feasibility: "Model-dependent",
    difficulty: "Intermediate",
    time: "2–4 hours",
    cost: "Free software; electricity and hardware costs vary",
    tags: [
      "old laptop",
      "server",
      "ollama",
      "local ai",
      "self hosting",
      "reuse",
    ],
    worksWith: [
      "Modern x86-64 or Apple Silicon laptops, subject to model size",
      "Linux or macOS where supported by the chosen software",
      "A wired or reliable local network",
    ],
    requirements: [
      "Exact CPU, RAM and storage details",
      "Healthy cooling system and power supply",
      "Operating system compatible with the selected model runtime",
    ],
    steps: [
      "Record CPU, RAM, storage, GPU and operating-system details.",
      "Choose a small model that fits available memory; check the model size before downloading.",
      "Install the local runtime from its official source.",
      "Run a small model and measure memory use, response speed and thermals.",
      "Expose the service only on a trusted local network and configure authentication or firewall rules.",
      "Add one self-hosted application and document how to stop, update and recover the service.",
    ],
    limitations: [
      "Not every old laptop can run useful local models.",
      "Large models can be slow or fail due to memory limits.",
      "A laptop battery or cooling system may need attention before sustained server use.",
    ],
    sources: [
      {
        label: "Ollama for macOS",
        url: "https://ollama.com/download/mac",
        kind: "Official documentation",
      },
      {
        label: "Ollama documentation",
        url: "https://docs.ollama.com/",
        kind: "Official documentation",
      },
    ],
    proofStatus: "Needs device verification",
  },
  {
    id: "local-camera-search",
    title: "Search your security cameras by events, not timestamps",
    subtitle:
      "Find people, vehicles or motion events using local video analysis.",
    description:
      "A local network video recorder can run object detection against compatible IP-camera streams and index events so a household can review relevant clips instead of scrubbing hours of footage. Frigate is an established open-source project in this space; this card explains how to configure it responsibly rather than claiming the capability is new.",
    category: "Devices",
    icon: "camera",
    gradient: "cyan",
    feasibility: "Feasible",
    difficulty: "Advanced",
    time: "Half day to a weekend",
    cost: "Free software; compatible camera and compute hardware required",
    tags: [
      "cctv",
      "camera",
      "security",
      "object detection",
      "frigate",
      "local ai",
      "privacy",
    ],
    worksWith: [
      "RTSP-capable IP cameras",
      "A Docker-capable host",
      "Optional supported AI accelerator",
      "Home Assistant for automations",
    ],
    requirements: [
      "Camera model and stream protocol",
      "Wired or reliable local network",
      "Storage sized for retention needs",
      "A host with enough compute for selected detection settings",
    ],
    steps: [
      "Check whether the camera provides a supported local stream such as RTSP.",
      "Install Frigate using its official installation guide on a suitable host.",
      "Connect one camera and confirm the stream works before adding more.",
      "Configure only the object classes and zones you need.",
      "Test detections with known clips and measure false positives.",
      "Keep footage local, restrict access and set a retention period appropriate to your needs.",
    ],
    limitations: [
      "Not every consumer camera exposes a local stream.",
      "Detection performance depends on camera placement, lighting and hardware.",
      "Object detection is not identity verification and should not be used to make consequential decisions about people.",
    ],
    sources: [
      {
        label: "Frigate introduction and local object detection",
        url: "https://docs.frigate.video/",
        kind: "Existing project",
      },
      {
        label: "Frigate installation and hardware preparation",
        url: "https://docs.frigate.video/frigate/installation/",
        kind: "Official documentation",
      },
      {
        label: "Home Assistant documentation",
        url: "https://www.home-assistant.io/docs/",
        kind: "Official documentation",
      },
    ],
    proofStatus: "Documented path",
  },
  {
    id: "old-phone-camera",
    title: "Give an old phone a second life as a local camera",
    subtitle:
      "Reuse a spare phone as a camera feed for a private monitoring setup.",
    description:
      "A spare phone can sometimes expose a camera stream that a local NVR or home-automation system can use. The phone is the camera; a separate computer performs event detection and recording. This is reuse and automation, not a claim that the phone alone becomes a powerful AI system.",
    category: "Devices",
    icon: "smartphone",
    gradient: "blue",
    feasibility: "Model-dependent",
    difficulty: "Intermediate",
    time: "1–3 hours",
    cost: "Free software may be available; phone stand and power supply may be needed",
    tags: [
      "old phone",
      "smartphone",
      "camera",
      "reuse",
      "rtsp",
      "frigate",
      "home monitoring",
    ],
    worksWith: [
      "Android phones with a compatible camera-streaming application",
      "A local NVR that accepts the chosen stream",
      "A stable Wi-Fi connection and continuous power",
    ],
    requirements: [
      "Spare phone with a healthy battery and camera",
      "A tested local streaming method",
      "A separate host if AI detection is desired",
      "A safe mounting position and power arrangement",
    ],
    steps: [
      "Check battery condition and whether the phone can safely remain powered for extended periods.",
      "Choose a reputable camera-streaming method that exposes a local stream; verify permissions and network behaviour.",
      "Test the stream on your private network.",
      "Connect the stream to a compatible local NVR such as Frigate if supported.",
      "Begin with motion or object-event detection in a limited test area.",
      "Secure the phone, keep it ventilated and set up a clear recording-retention policy.",
    ],
    limitations: [
      "Some phones stop camera streaming in the background or after OS updates.",
      "Continuous charging can increase heat and battery wear.",
      "A camera feed does not provide reliable identity recognition.",
      "Do not record private spaces or people without appropriate consent.",
    ],
    sources: [
      {
        label: "Frigate documentation",
        url: "https://docs.frigate.video/",
        kind: "Existing project",
      },
      {
        label: "Android permissions overview",
        url: "https://developer.android.com/guide/topics/permissions/overview",
        kind: "Official documentation",
      },
    ],
    proofStatus: "Needs device verification",
  },
  {
    id: "ir-smart-home",
    title: "Make an old AC or TV controllable from your phone",
    subtitle:
      "Add a local infrared bridge to appliances that already use a remote.",
    description:
      "Many older appliances use infrared remotes. A compatible IR transmitter connected to an ESPHome-supported board can expose commands to Home Assistant. This is mostly ordinary automation; an AI model is optional and not required for reliable button presses.",
    category: "Home",
    icon: "radio",
    gradient: "amber",
    feasibility: "AI not needed",
    difficulty: "Intermediate",
    time: "2–4 hours",
    cost: "Free software; IR hardware required",
    tags: [
      "air conditioner",
      "ac",
      "tv",
      "infrared",
      "ir blaster",
      "esphome",
      "home assistant",
      "retrofit",
    ],
    worksWith: [
      "Appliances with IR remote control",
      "ESPHome-supported microcontroller board",
      "Home Assistant or another compatible controller",
    ],
    requirements: [
      "Confirm the appliance uses infrared rather than RF or Bluetooth",
      "Compatible IR LED/transmitter and controller",
      "Correct voltage and driver circuit",
      "Line of sight to the appliance receiver",
    ],
    steps: [
      "Identify the original remote type and appliance model.",
      "Select a compatible ESPHome board and IR transmitter circuit.",
      "Follow the ESPHome remote-transmitter documentation and wire the circuit safely.",
      "Capture or configure the appliance command codes using a supported workflow.",
      "Expose tested commands to Home Assistant.",
      "Keep temperature and power controls within safe operating limits and retain the original remote.",
    ],
    limitations: [
      "Some remotes use RF, Bluetooth or proprietary protocols rather than IR.",
      "A transmitter may need line of sight.",
      "Incorrect AC state assumptions can produce confusing controls; verify actual device state where possible.",
    ],
    sources: [
      {
        label: "ESPHome remote transmitter",
        url: "https://esphome.io/components/remote_transmitter.html",
        kind: "Official documentation",
      },
      {
        label: "Home Assistant documentation",
        url: "https://www.home-assistant.io/docs/",
        kind: "Official documentation",
      },
    ],
    proofStatus: "Documented path",
  },
  {
    id: "smart-mirror",
    title: "Build a smart mirror with a personal AI assistant",
    subtitle: "Turn a spare display into a glanceable dashboard for your home.",
    description:
      "A two-way mirror, display and small computer can show calendar, weather, commute and home information. MagicMirror² is an established open-source dashboard platform. AI can optionally summarise a schedule or answer questions, but the mirror itself does not need AI to work.",
    category: "Makers",
    icon: "monitor",
    gradient: "pink",
    feasibility: "AI-assisted",
    difficulty: "Intermediate",
    time: "Half day to a weekend",
    cost: "Free software; display and frame materials required",
    tags: [
      "smart mirror",
      "raspberry pi",
      "display",
      "dashboard",
      "home assistant",
      "maker",
    ],
    worksWith: [
      "Raspberry Pi or another supported computer",
      "HDMI display",
      "Two-way mirror acrylic or glass",
      "MagicMirror² modules",
    ],
    requirements: [
      "Display and computing device",
      "Safe frame and ventilation",
      "Network access for live modules",
      "Optional microphone and speakers for voice interaction",
    ],
    steps: [
      "Prototype the dashboard on an ordinary monitor before building the mirror frame.",
      "Install MagicMirror² using its official documentation.",
      "Add only the modules you need, such as calendar and weather.",
      "Connect Home Assistant or another approved local data source if desired.",
      "Add an AI summary feature only after the basic dashboard is stable.",
      "Build the frame with safe electrical isolation and ventilation.",
    ],
    limitations: [
      "Calendar and weather modules need data access and may use external services.",
      "Voice features require extra hardware and careful privacy choices.",
      "Two-way mirror materials and display brightness affect readability.",
    ],
    sources: [
      {
        label: "MagicMirror² repository",
        url: "https://github.com/MagicMirrorOrg/MagicMirror",
        kind: "Existing project",
      },
      {
        label: "Home Assistant documentation",
        url: "https://www.home-assistant.io/docs/",
        kind: "Official documentation",
      },
    ],
    proofStatus: "Documented path",
  },
  {
    id: "bird-soundscape",
    title: "Turn a Raspberry Pi into a wildlife listening station",
    subtitle:
      "Identify likely bird and other wildlife sounds from a local microphone.",
    description:
      "A small computer and outdoor microphone can continuously analyse sound and record likely wildlife detections. BirdNET-Go is an existing self-hosted project that runs local inference and provides a dashboard. Treat model output as a hypothesis that needs review, not a definitive species record.",
    category: "Makers",
    icon: "bird",
    gradient: "green",
    feasibility: "Feasible",
    difficulty: "Intermediate",
    time: "Half day",
    cost: "Free software; microphone and suitable host required",
    tags: [
      "raspberry pi",
      "bird",
      "wildlife",
      "bioacoustics",
      "sound",
      "nature",
      "edge ai",
    ],
    worksWith: [
      "Raspberry Pi, mini PC or home server meeting project requirements",
      "USB or network microphone",
      "BirdNET-Go and supported model assets",
    ],
    requirements: [
      "Host with sufficient memory and storage",
      "Microphone protected from weather",
      "A location where recording is lawful and appropriate",
      "Time and location metadata for useful observations",
    ],
    steps: [
      "Read BirdNET-Go installation and hardware guidance.",
      "Connect a microphone and check recording levels.",
      "Install the application on a supported host.",
      "Run a short test and inspect spectrograms and confidence values.",
      "Review uncertain detections manually and keep original audio clips.",
      "Export observations with date, time and location metadata where appropriate.",
    ],
    limitations: [
      "Background noise, microphone placement and species similarity affect accuracy.",
      "A model detection is not proof of species presence.",
      "Outdoor recording must respect privacy and local wildlife rules.",
    ],
    sources: [
      {
        label: "BirdNET-Go repository",
        url: "https://github.com/tphakala/birdnet-go",
        kind: "Existing project",
      },
      {
        label: "Microsoft AI for Good biodiversity hub",
        url: "https://github.com/microsoft/Biodiversity",
        kind: "Existing project",
      },
    ],
    proofStatus: "Documented path",
  },
  {
    id: "plant-health-triage",
    title: "Build a plant-health photo triage assistant",
    subtitle:
      "Use a leaf photo to find possible issues and the right next checks.",
    description:
      "A computer-vision model can classify some visible leaf patterns, but field diagnosis is difficult. The responsible use is triage: suggest possible categories, request better photos and recommend evidence-based checks rather than declaring a disease from one image.",
    category: "Home",
    icon: "sprout",
    gradient: "green",
    feasibility: "AI-assisted",
    difficulty: "Intermediate",
    time: "Half day for a demo",
    cost: "Free datasets and tools; inference hardware varies",
    tags: [
      "plants",
      "garden",
      "agriculture",
      "leaf disease",
      "computer vision",
      "dataset",
    ],
    worksWith: [
      "Phone camera",
      "A trained image classifier or accessible inference model",
      "A labelled dataset relevant to the target crops",
    ],
    requirements: [
      "Crop and plant-type information",
      "Clear images of leaf and whole plant",
      "A model trained for the target crops and conditions",
      "Human review or local agricultural expertise",
    ],
    steps: [
      "Choose one crop and define the small set of conditions the prototype will cover.",
      "Inspect dataset licence, class balance and image conditions before training.",
      "Train or select a baseline classifier and reserve a test set.",
      "Ask the user for multiple views and basic context such as watering and recent weather.",
      "Show ranked possibilities with confidence and what evidence is missing.",
      "Direct uncertain or severe cases to an agricultural expert.",
    ],
    limitations: [
      "Lab images often differ from real field images.",
      "Nutrient issues, pests and diseases can look similar.",
      "Do not recommend pesticides or treatment solely from a model prediction.",
    ],
    sources: [
      {
        label: "PlantVillage dataset",
        url: "https://github.com/spMohanty/PlantVillage-Dataset",
        kind: "Existing project",
      },
      {
        label: "OpenCV documentation",
        url: "https://docs.opencv.org/",
        kind: "Official documentation",
      },
    ],
    proofStatus: "Custom build",
  },
  {
    id: "robot-vision",
    title: "Give a small robot the ability to recognise objects",
    subtitle: "Add camera perception to a Raspberry Pi or ROS 2 robot.",
    description:
      "A camera, object detector and ROS 2 node can publish detected objects and positions for a robot application. Recognition alone is not safe navigation or grasping; calibration, coordinate transforms and collision checks are separate engineering tasks.",
    category: "Makers",
    icon: "bot",
    gradient: "violet",
    feasibility: "Model-dependent",
    difficulty: "Advanced",
    time: "1–2 days for a basic demo",
    cost: "Free software; camera and compute hardware required",
    tags: [
      "robot",
      "ros2",
      "raspberry pi",
      "computer vision",
      "opencv",
      "object detection",
    ],
    worksWith: [
      "ROS 2-compatible computer",
      "USB or CSI camera supported by the host",
      "A compatible detector and ROS 2 image pipeline",
    ],
    requirements: [
      "ROS 2 distribution matching the robot workspace",
      "Camera calibration if metric geometry is needed",
      "Compute capacity for the selected model",
      "A safe test area and emergency stop",
    ],
    steps: [
      "Confirm the robot and camera publish a ROS 2 image topic.",
      "Run a baseline detector on recorded images before connecting actuators.",
      "Publish detections with class, confidence and image coordinates.",
      "Calibrate the camera and transform coordinates only if the application needs them.",
      "Test on a stationary robot with known objects.",
      "Add motion or grasping only after independent safety and collision checks.",
    ],
    limitations: [
      "Small computers may not run real-time models at useful frame rates.",
      "Lighting, occlusion and camera calibration affect results.",
      "Object detection does not establish safe distance or physical graspability.",
    ],
    sources: [
      {
        label: "ROS 2 documentation",
        url: "https://docs.ros.org/en/humble/",
        kind: "Official documentation",
      },
      {
        label: "OpenCV documentation",
        url: "https://docs.opencv.org/",
        kind: "Official documentation",
      },
    ],
    proofStatus: "Custom build",
  },
  {
    id: "printer-watch",
    title: "Watch a 3D print for failures automatically",
    subtitle: "Use a camera and computer vision to flag likely print defects.",
    description:
      "A camera can monitor a 3D printer and a vision model can flag spaghetti-like failures or unexpected changes. Obico is an established project in this category. The guide should explain camera placement, model limits and safe pause controls.",
    category: "Makers",
    icon: "printer",
    gradient: "amber",
    feasibility: "Feasible",
    difficulty: "Intermediate",
    time: "2–5 hours",
    cost: "Free core software; camera and compatible printer required",
    tags: [
      "3d printer",
      "octoprint",
      "obico",
      "computer vision",
      "maker",
      "failure detection",
    ],
    worksWith: [
      "Supported 3D printer control setup",
      "Webcam or compatible camera",
      "OctoPrint or another documented integration path",
    ],
    requirements: [
      "Printer and firmware compatibility",
      "Stable camera view of the print area",
      "Network connection to the monitoring host",
      "Manual emergency-stop access",
    ],
    steps: [
      "Check printer compatibility in the Obico documentation.",
      "Set up OctoPrint or the supported printer connection.",
      "Mount the camera so the full print area is visible.",
      "Run test prints and inspect detection alerts.",
      "Tune notification sensitivity to reduce false alarms.",
      "Keep human supervision and physical emergency controls available.",
    ],
    limitations: [
      "False positives and missed failures are possible.",
      "Camera angle, lighting, filament colour and print geometry matter.",
      "A software pause command is not a substitute for a physical safety control.",
    ],
    sources: [
      {
        label: "Obico server repository",
        url: "https://github.com/TheSpaghettiDetective/obico-server",
        kind: "Existing project",
      },
      {
        label: "OctoPrint documentation",
        url: "https://docs.octoprint.org/",
        kind: "Official documentation",
      },
    ],
    proofStatus: "Documented path",
  },
  {
    id: "paperless-vault",
    title: "Turn a folder of scans into a searchable document vault",
    subtitle:
      "OCR, classify and retrieve receipts, manuals and paperwork locally.",
    description:
      "A document archive can ingest scans, run OCR, preserve originals and make files searchable. Paperless-ngx is an established self-hosted document-management system. AI can optionally suggest tags or answer questions, but OCR and deterministic metadata should remain the foundation.",
    category: "Computers",
    icon: "file-text",
    gradient: "blue",
    feasibility: "AI-assisted",
    difficulty: "Intermediate",
    time: "2–5 hours",
    cost: "Free software; storage and scanner costs vary",
    tags: [
      "documents",
      "ocr",
      "receipts",
      "paperless",
      "archive",
      "local ai",
      "search",
    ],
    worksWith: [
      "Scanned PDFs and image files",
      "A computer or NAS capable of hosting the archive",
      "Paperless-ngx and OCR components",
    ],
    requirements: [
      "Storage with backup",
      "Scans or a scanner/mobile capture workflow",
      "Local host and network access",
      "Document retention and privacy plan",
    ],
    steps: [
      "Install Paperless-ngx using its official setup guide.",
      "Create an import folder and test with non-sensitive documents.",
      "Configure OCR languages that match the documents.",
      "Review extracted dates, correspondents and tags before relying on them.",
      "Enable optional local semantic search only after the archive works.",
      "Back up both documents and metadata and test restoration.",
    ],
    limitations: [
      "OCR can misread handwriting, stamps, low-resolution scans and regional scripts.",
      "A searchable archive is not automatically a legally complete record.",
      "Sensitive documents require access controls and encrypted backups.",
    ],
    sources: [
      {
        label: "Paperless-ngx documentation",
        url: "https://docs.paperless-ngx.com/",
        kind: "Existing project",
      },
      {
        label: "OCRmyPDF documentation",
        url: "https://ocrmypdf.readthedocs.io/",
        kind: "Existing project",
      },
    ],
    proofStatus: "Documented path",
  },
  {
    id: "meeting-transcriber",
    title: "Turn meeting recordings into searchable notes",
    subtitle: "Transcribe audio locally and link summaries back to timestamps.",
    description:
      "OpenAI Whisper and faster-whisper can transcribe recorded speech. A separate summarisation step can produce action items, but the output should link every claim to transcript timestamps so people can verify it.",
    category: "Computers",
    icon: "audio-lines",
    gradient: "cyan",
    feasibility: "AI-assisted",
    difficulty: "Beginner",
    time: "1–3 hours",
    cost: "Free software; processing hardware required",
    tags: [
      "meeting",
      "transcription",
      "whisper",
      "notes",
      "summaries",
      "offline",
    ],
    worksWith: [
      "Common audio formats",
      "Windows, macOS or Linux host",
      "Whisper or faster-whisper",
    ],
    requirements: [
      "Recording made with participants' knowledge and appropriate consent",
      "Enough storage for audio and transcript",
      "Compute suited to chosen model size",
    ],
    steps: [
      "Use a recording where you have permission to transcribe and retain it.",
      "Install Whisper or faster-whisper following its documentation.",
      "Transcribe with timestamps and the correct language setting.",
      "Review names, numbers and technical terms manually.",
      "Generate a summary and action list with references to transcript time ranges.",
      "Export transcript and notes; apply a retention policy to the original audio.",
    ],
    limitations: [
      "Speaker identification is not automatically reliable.",
      "Transcription errors can change names, numbers and commitments.",
      "Do not treat the generated summary as an official meeting record without review.",
    ],
    sources: [
      {
        label: "OpenAI Whisper repository",
        url: "https://github.com/openai/whisper",
        kind: "Existing project",
      },
      {
        label: "faster-whisper repository",
        url: "https://github.com/SYSTRAN/faster-whisper",
        kind: "Existing project",
      },
    ],
    proofStatus: "Documented path",
  },
  {
    id: "lecture-revision",
    title: "Convert lectures into a revision pack",
    subtitle:
      "Turn class recordings into timestamped notes, flashcards and practice questions.",
    description:
      "Transcribe a lecture, segment it by topic and draft a revision pack. Every note and question should link to the transcript time or slide that supports it. The system must distinguish lecturer statements from AI-generated explanations.",
    category: "Computers",
    icon: "book-open",
    gradient: "violet",
    feasibility: "AI-assisted",
    difficulty: "Beginner",
    time: "1–3 hours",
    cost: "Free software; local compute or optional cloud inference",
    tags: [
      "students",
      "lecture",
      "study",
      "flashcards",
      "quiz",
      "whisper",
      "learning",
    ],
    worksWith: [
      "Lecture audio or video",
      "Slides or notes when available",
      "Whisper-compatible local transcription workflow",
      "Anki or CSV flashcard export",
    ],
    requirements: [
      "Permission to record and process the lecture",
      "Good enough audio quality",
      "Course terminology and source slides for checking",
    ],
    steps: [
      "Import a permitted lecture recording and any supporting slides.",
      "Transcribe the audio with timestamps.",
      "Split the transcript into topics and identify uncertain terms.",
      "Generate concise notes, flashcards and practice questions.",
      "Attach a source timestamp or slide reference to each generated item.",
      "Review every card before importing it into a study app.",
    ],
    limitations: [
      "Poor audio and overlapping speakers reduce transcription quality.",
      "Generated questions may be ambiguous or outside the taught material.",
      "Students should follow course recording and copyright rules.",
    ],
    sources: [
      {
        label: "OpenAI Whisper repository",
        url: "https://github.com/openai/whisper",
        kind: "Existing project",
      },
      {
        label: "Anki",
        url: "https://apps.ankiweb.net/",
        kind: "Existing project",
      },
    ],
    proofStatus: "Custom build",
  },
  {
    id: "subtitle-studio",
    title: "Create and translate subtitles locally",
    subtitle: "Generate timestamped captions and export SRT or WebVTT files.",
    description:
      "A local transcription model can create a first subtitle draft. A separate translation model can create another language version. Keep original and translated text side by side and require review, especially for names, technical terms and code-mixed speech.",
    category: "Creative",
    icon: "captions",
    gradient: "pink",
    feasibility: "AI-assisted",
    difficulty: "Intermediate",
    time: "1–4 hours",
    cost: "Free software; hardware depends on model",
    tags: [
      "subtitles",
      "captions",
      "translation",
      "video",
      "whisper",
      "creator",
    ],
    worksWith: [
      "Audio/video files supported by FFmpeg and the selected model",
      "Whisper or faster-whisper",
      "Subtitle editor for manual correction",
    ],
    requirements: [
      "Source media you are allowed to process",
      "Correct source language",
      "Target-language reviewer for quality assurance",
    ],
    steps: [
      "Extract or load audio from the source video.",
      "Generate a timestamped transcript.",
      "Correct transcription errors before translation.",
      "Translate subtitle segments while preserving timing and context.",
      "Review line lengths, reading speed, names and idioms.",
      "Export SRT or WebVTT and test in the target video player.",
    ],
    limitations: [
      "Machine translation can lose humour, context and speaker intent.",
      "Timing may need manual adjustment after translation.",
      "Do not publish captions as certified translations without qualified review.",
    ],
    sources: [
      {
        label: "OpenAI Whisper repository",
        url: "https://github.com/openai/whisper",
        kind: "Existing project",
      },
      {
        label: "FFmpeg documentation",
        url: "https://ffmpeg.org/documentation.html",
        kind: "Official documentation",
      },
    ],
    proofStatus: "Documented path",
  },
  {
    id: "podcast-index",
    title: "Make a podcast searchable by topic and timestamp",
    subtitle:
      "Find the exact moment an episode discusses a person, idea or question.",
    description:
      "Transcribe episodes, segment them into timestamped passages and create a local search index. A listener can search a phrase and jump to the relevant moment. Summaries are secondary; the timestamped original audio is the source of truth.",
    category: "Creative",
    icon: "podcast",
    gradient: "violet",
    feasibility: "AI-assisted",
    difficulty: "Intermediate",
    time: "2–4 hours for a prototype",
    cost: "Free software; storage and compute required",
    tags: [
      "podcast",
      "audio",
      "search",
      "transcription",
      "semantic search",
      "creator",
    ],
    worksWith: [
      "Audio files or RSS feeds where download is permitted",
      "Whisper-compatible transcription",
      "Local full-text or vector search",
    ],
    requirements: [
      "Rights or permission to process the audio",
      "Audio storage",
      "Transcript generation and index storage",
    ],
    steps: [
      "Import an episode file or a permitted RSS enclosure.",
      "Transcribe it with timestamps.",
      "Split the transcript into searchable segments.",
      "Index exact text and optional semantic embeddings.",
      "Search for a topic and show matching transcript excerpts.",
      "Open the episode at the matching timestamp and verify the context.",
    ],
    limitations: [
      "Speaker names and proper nouns may be wrong.",
      "Episode feeds and audio availability can change.",
      "Respect copyright, RSS terms and creator permissions.",
    ],
    sources: [
      {
        label: "OpenAI Whisper repository",
        url: "https://github.com/openai/whisper",
        kind: "Existing project",
      },
      {
        label: "FFmpeg documentation",
        url: "https://ffmpeg.org/documentation.html",
        kind: "Official documentation",
      },
    ],
    proofStatus: "Custom build",
  },
  {
    id: "private-photo-search",
    title: "Search your personal photo library by what is in the picture",
    subtitle:
      "Find images using natural-language descriptions while keeping your library self-hosted.",
    description:
      "A self-hosted photo manager can use machine-learning features to search images by visual content. Immich documents smart search and other ML-powered features. This is an existing capability worth discovering and configuring, not a new AI invention.",
    category: "Computers",
    icon: "images",
    gradient: "blue",
    feasibility: "Feasible",
    difficulty: "Intermediate",
    time: "2–5 hours",
    cost: "Free software; storage and server hardware required",
    tags: [
      "photos",
      "image search",
      "immich",
      "local ai",
      "self hosted",
      "family archive",
    ],
    worksWith: [
      "A self-hosted Immich installation",
      "Phone or camera photo exports",
      "A server with storage and supported ML resources",
    ],
    requirements: [
      "A backup before importing a large library",
      "Server and storage capacity",
      "Network and account security configuration",
    ],
    steps: [
      "Back up the original photo library before migration.",
      "Install Immich following its official documentation.",
      "Import a small test collection.",
      "Allow machine-learning processing to complete.",
      "Try text searches and check false matches.",
      "Test restore from backup before relying on the archive.",
    ],
    limitations: [
      "Smart search is not perfect and can miss or mislabel images.",
      "Face recognition and personal photos are sensitive; secure access carefully.",
      "Self-hosting means the owner is responsible for backup and updates.",
    ],
    sources: [
      {
        label: "Immich documentation",
        url: "https://immich.app/docs/",
        kind: "Existing project",
      },
      {
        label: "Immich smart search",
        url: "https://immich.app/docs/features/smart-search",
        kind: "Official documentation",
      },
    ],
    proofStatus: "Documented path",
  },
  {
    id: "product-photo-studio",
    title: "Create consistent product photos from simple shots",
    subtitle:
      "Use local image workflows to remove backgrounds and generate controlled scenes.",
    description:
      "A creator or small seller can start with a clean product photograph and use a node-based image workflow for background removal, relighting or scene generation. Keep the original product pixels and verify that generated scenes do not alter important product details.",
    category: "Creative",
    icon: "image",
    gradient: "amber",
    feasibility: "AI-assisted",
    difficulty: "Intermediate",
    time: "2–5 hours",
    cost: "Free software; suitable GPU or hosted compute may be needed",
    tags: [
      "product photography",
      "comfyui",
      "background removal",
      "ecommerce",
      "image generation",
    ],
    worksWith: [
      "ComfyUI-compatible computer",
      "Source product images",
      "Models whose licences permit the intended use",
    ],
    requirements: [
      "Clear original product photographs",
      "Sufficient GPU memory or a slower CPU workflow",
      "Review of model and asset licences",
    ],
    steps: [
      "Photograph the product with even lighting and a plain background.",
      "Install ComfyUI from its official repository.",
      "Choose a workflow and model with suitable usage rights.",
      "Create a background-removal or controlled-scene workflow.",
      "Compare the result with the original to ensure product shape, labels and colour remain accurate.",
      "Export several sizes and retain the unmodified source photograph.",
    ],
    limitations: [
      "Generative models may alter labels, logos, dimensions or product details.",
      "Model licences vary and must be checked.",
      "A generated image should not misrepresent the actual item for sale.",
    ],
    sources: [
      {
        label: "ComfyUI repository",
        url: "https://github.com/comfyanonymous/ComfyUI",
        kind: "Existing project",
      },
      {
        label: "Krita AI Diffusion plugin",
        url: "https://github.com/Acly/krita-ai-diffusion",
        kind: "Existing project",
      },
    ],
    proofStatus: "Documented path",
  },
  {
    id: "image-alt-text",
    title: "Generate draft image descriptions for accessibility",
    subtitle:
      "Create editable alt-text suggestions and review them before publishing.",
    description:
      "A vision-language model can draft concise descriptions of images for screen-reader users. The editor should ask what the image is intended to communicate and let a human approve the description. Automated captions are drafts, not guaranteed accessibility compliance.",
    category: "Creative",
    icon: "accessibility",
    gradient: "cyan",
    feasibility: "AI-assisted",
    difficulty: "Beginner",
    time: "1–3 hours",
    cost: "Free local model possible; compute requirements vary",
    tags: [
      "accessibility",
      "alt text",
      "screen reader",
      "vision model",
      "images",
      "web",
    ],
    worksWith: [
      "Image files",
      "A vision-language model or accessibility API",
      "A human content editor",
    ],
    requirements: [
      "Images and their surrounding page context",
      "A model that accepts images",
      "Review process for sensitive or technical imagery",
    ],
    steps: [
      "Load an image and provide its intended context.",
      "Generate a short description using a suitable vision model.",
      "Ask the editor to check names, relationships, text and important visual details.",
      "Choose concise alt text or mark the image decorative when appropriate.",
      "Preview the page with a screen reader or accessibility inspection tool.",
      "Keep a human-reviewed record of the final description.",
    ],
    limitations: [
      "Vision models can hallucinate objects, identities and relationships.",
      "Alt text depends on the image purpose and surrounding content.",
      "Do not identify people or infer sensitive attributes from images.",
    ],
    sources: [
      {
        label: "W3C Images tutorial",
        url: "https://www.w3.org/WAI/tutorials/images/",
        kind: "Official documentation",
      },
      {
        label: "Ollama vision capabilities",
        url: "https://ollama.com/blog/vision-models",
        kind: "Official documentation",
      },
    ],
    proofStatus: "Custom build",
  },
  {
    id: "codebase-onboarding",
    title: "Understand an unfamiliar codebase with a guided map",
    subtitle:
      "Find entry points, major modules, dependencies and likely execution paths.",
    description:
      "A local codebase index can map imports, symbols, tests and entry points. An AI assistant can explain the map and answer questions with file and line references. Existing tools such as Aider already map repositories, so the value here is an explainable onboarding report that remains tied to code evidence.",
    category: "Computers",
    icon: "code",
    gradient: "violet",
    feasibility: "AI-assisted",
    difficulty: "Intermediate",
    time: "2–4 hours for a prototype",
    cost: "Free tools; local model or optional API",
    tags: [
      "coding",
      "github",
      "repository",
      "codebase",
      "developer",
      "local ai",
    ],
    worksWith: [
      "Git repositories in supported languages",
      "Static-analysis and language-server tools",
      "A local or remote model for explanations",
    ],
    requirements: [
      "A repository you are allowed to inspect",
      "Dependency installation where static analysis requires it",
      "A model context window suited to the project",
    ],
    steps: [
      "Clone or open a repository you are authorised to inspect.",
      "Build a file tree and identify manifests, entry points and tests.",
      "Extract import and symbol relationships where supported.",
      "Generate module summaries with file and line references.",
      "Ask questions and verify every answer against the cited code.",
      "Regenerate the map after code changes and mark unsupported languages.",
    ],
    limitations: [
      "Dynamic language behaviour may not be visible from static analysis.",
      "Generated explanations can be wrong; citations must be checked.",
      "Do not upload private source code to a third-party service without permission.",
    ],
    sources: [
      {
        label: "Aider repository and codebase map",
        url: "https://github.com/Aider-AI/aider",
        kind: "Existing project",
      },
      {
        label: "Tree-sitter documentation",
        url: "https://tree-sitter.github.io/tree-sitter/",
        kind: "Official documentation",
      },
    ],
    proofStatus: "Documented path",
  },
  {
    id: "offline-language-tutor",
    title: "Build a private language-practice companion",
    subtitle:
      "Practise speaking with local speech recognition and generated responses.",
    description:
      "A local voice pipeline can transcribe speech, provide practice prompts and speak responses. This is a custom assembly of speech and language components, not a guarantee of accurate pronunciation scoring. Start with conversation practice and vocabulary recall.",
    category: "Home",
    icon: "languages",
    gradient: "green",
    feasibility: "Model-dependent",
    difficulty: "Intermediate",
    time: "Half day",
    cost: "Free software; microphone and compute required",
    tags: [
      "language learning",
      "offline",
      "voice",
      "whisper",
      "piper",
      "local ai",
    ],
    worksWith: [
      "Computer capable of running speech models",
      "Whisper or whisper.cpp for speech recognition",
      "Local language model and text-to-speech engine",
    ],
    requirements: [
      "Microphone and speaker/headphones",
      "Models that support the target language",
      "A curated vocabulary and lesson plan",
    ],
    steps: [
      "Choose one target language and a limited beginner-level lesson.",
      "Set up speech recognition and confirm it handles the learner accent reasonably.",
      "Connect a local conversation model with a fixed role and vocabulary scope.",
      "Add text-to-speech for responses.",
      "Save the transcript so learners can review mistakes.",
      "Ask a language teacher or fluent speaker to review prompts and corrections.",
    ],
    limitations: [
      "Accent and dialect performance varies by model.",
      "Pronunciation assessment requires specialised evaluation and should not be improvised.",
      "Offline performance depends on the computer and chosen models.",
    ],
    sources: [
      {
        label: "Whisper repository",
        url: "https://github.com/openai/whisper",
        kind: "Existing project",
      },
      {
        label: "Piper text-to-speech",
        url: "https://github.com/rhasspy/piper",
        kind: "Existing project",
      },
    ],
    proofStatus: "Custom build",
  },
  {
    id: "audio-stem-lab",
    title: "Separate vocals and instruments from audio",
    subtitle:
      "Create practice tracks, karaoke drafts or stems from audio you may process.",
    description:
      "Source-separation models can estimate vocals and accompaniment from a mixed track. Demucs is an established open-source implementation. The separated stems are approximations and may contain artefacts; this is useful for practice and analysis, not a replacement for original multitrack recordings.",
    category: "Creative",
    icon: "audio-lines",
    gradient: "pink",
    feasibility: "Feasible",
    difficulty: "Intermediate",
    time: "1–3 hours",
    cost: "Free software; GPU can improve speed",
    tags: ["audio", "music", "vocals", "stem separation", "demucs", "creator"],
    worksWith: [
      "Audio files supported by FFmpeg",
      "A compatible Python environment",
      "Demucs model and sufficient storage",
    ],
    requirements: [
      "Audio you own or are permitted to process",
      "CPU/GPU resources",
      "Enough space for intermediate and output files",
    ],
    steps: [
      "Install Demucs using its project instructions.",
      "Choose a short test audio file you have permission to process.",
      "Run separation using a documented model preset.",
      "Listen to each stem and inspect artefacts.",
      "Export the stems in a suitable format.",
      "Keep licence and attribution records for source audio and any downstream use.",
    ],
    limitations: [
      "Separation is imperfect and can leave bleed or distort instruments.",
      "Processing time and memory depend on file length and hardware.",
      "Copyright and platform rules still apply to the source and resulting stems.",
    ],
    sources: [
      {
        label: "Demucs repository",
        url: "https://github.com/facebookresearch/demucs",
        kind: "Existing project",
      },
      {
        label: "FFmpeg documentation",
        url: "https://ffmpeg.org/documentation.html",
        kind: "Official documentation",
      },
    ],
    proofStatus: "Documented path",
  },
  {
    id: "garden-irrigation",
    title: "Build a sensor-based garden watering advisor",
    subtitle:
      "Combine soil readings and weather context to suggest when plants may need water.",
    description:
      "A soil-moisture sensor and microcontroller can log readings and trigger simple rules. AI is optional: deterministic thresholds are often safer for watering. A model may help identify trends or explain anomalies after enough local data has been collected.",
    category: "Makers",
    icon: "sprout",
    gradient: "green",
    feasibility: "AI not needed",
    difficulty: "Intermediate",
    time: "Half day",
    cost: "Free software; sensor and microcontroller required",
    tags: [
      "garden",
      "irrigation",
      "soil moisture",
      "esp32",
      "esphome",
      "iot",
      "home assistant",
    ],
    worksWith: [
      "ESPHome-supported microcontroller",
      "Compatible capacitive soil-moisture sensor",
      "Home Assistant or another data logger",
    ],
    requirements: [
      "Sensor suited to the soil and pot/bed",
      "Weather-resistant enclosure and wiring",
      "Calibration for the growing medium",
      "Manual override for watering",
    ],
    steps: [
      "Select a sensor and microcontroller supported by ESPHome.",
      "Calibrate the sensor in the actual growing medium; do not rely on generic raw values.",
      "Log readings over several days and compare them with manual observations.",
      "Create conservative threshold alerts before automating a valve or pump.",
      "Add weather information only if the source and location are reliable.",
      "Review the schedule for each plant type and retain a manual override.",
    ],
    limitations: [
      "Low-cost sensors drift and need calibration.",
      "Moisture readings vary by soil type, sensor placement and salinity.",
      "Incorrect automatic watering can damage plants; start with alerts rather than unattended actuation.",
    ],
    sources: [
      {
        label: "ESPHome documentation",
        url: "https://esphome.io/",
        kind: "Official documentation",
      },
      {
        label: "Home Assistant documentation",
        url: "https://www.home-assistant.io/docs/",
        kind: "Official documentation",
      },
    ],
    proofStatus: "Custom build",
  },
];
