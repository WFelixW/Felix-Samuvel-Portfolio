/*
  PROJECT CONTENT + MEDIA MAP
  ---------------------------
  Put project thumbnail images in assets/images/
  Put GIFs or MP4 demos in assets/media/
  Keep the filenames below, or change the paths here.
  If no video is supplied, the static thumbnail stays in the centre.
*/
const PROJECTS = {
  "multi-ecu": {
    number: "01 / 04",
    short: "Multi-ECU CAN",
    title: "Multi-ECU CAN Communication EV Prototype",
    category: "AUTOMOTIVE EMBEDDED",
    description: "A distributed automotive control prototype built around multiple electronic control units communicating over a CAN bus.",
    tags: ["ESP32", "CAN BUS", "VECTOR CANOE", "CUSTOM PCB"],
    image: "assets/images/01-multi-ecu-cover.jpeg",
    video: "assets/media/01-multi-ecu-demo.mp4",
    gif: "assets/media/01-multi-ecu-demo.gif",
    gallery: [
      { type: "image", src: "assets/images/multi-ecu-01-layout.png", caption: "PCB layout — universal CAN ECU" },
      { type: "image", src: "assets/images/multi-ecu-02-board-render.png", caption: "Board render and component placement" },
      { type: "image", src: "assets/images/multi-ecu-03-dashboard-assembly.png", caption: "Dashboard ECU assembly" },
      { type: "image", src: "assets/images/multi-ecu-04-ecu-internals.png", caption: "Internal ECU hardware arrangement" },
      { type: "image", src: "assets/images/multi-ecu-05-enclosure-build.png", caption: "3D-printed enclosure and ECU integration" },
      { type: "image", src: "assets/images/multi-ecu-06-dashboard-unit.png", caption: "Dashboard unit prototype" },
      { type: "image", src: "assets/images/multi-ecu-07-dashboard-demo.png", caption: "EV dashboard operating display" },
      { type: "image", src: "assets/images/multi-ecu-08-canoe-test.png", caption: "CAN network demonstration setup" },
      { type: "image", src: "assets/images/multi-ecu-09-final-pcb-render.png", caption: "Universal CAN ECU — final PCB render" },
      { type: "video", src: "assets/media/01-multi-ecu-demo.mp4", caption: "Multi-ECU prototype demonstration" }
    ],
    detail: {
      overview: "A multi-node EV control prototype demonstrating how independent electronic control units exchange information over a Controller Area Network.",
      objective: "Build and demonstrate a distributed ECU architecture with live inputs, motor control, battery monitoring and CANoe-based observation.",
      work: [
        "Dashboard ECU with TFT display and potentiometer-based throttle input.",
        "Body Control Unit (BCU) for motor and body-related control functions.",
        "BMS ECU for current and temperature monitoring.",
        "CAN communication between controller nodes, with a 500 kbit/s bus configuration.",
        "Vector CANoe integration for monitoring and interaction.",
        "Universal ECU PCB concept intended to support multiple ECU roles."
      ],
      hardware: ["ESP32 development boards", "CAN transceiver modules", "TFT display", "N20 motor with encoder", "TB6612FNG motor driver", "INA219 current sensor", "DS18B20 temperature sensor"],
      software: ["Embedded C / Arduino", "MCP_CAN library", "Vector CANoe", "CAPL"],
      results: "Demonstrated communication between physical ECU nodes and integrated the prototype with a CANoe-based test environment.",
      media: "The gallery contains PCB design views, enclosure and assembly photographs, dashboard operation and the demonstration video."
    },
    github: "https://github.com/WFelixW"
  },
  "terraflow": {
    number: "02 / 04",
    short: "TerraFlow",
    title: "TerraFlow — Solar-Powered Remote Irrigation",
    category: "IOT / ENERGY SYSTEMS",
    description: "A remotely operated irrigation controller designed for a field installation, combining solar power, cellular connectivity and automated valve control.",
    tags: ["ESP32", "A7670C 4G", "SOLAR", "PCB"],
    image: "assets/images/02-terraflow-cover.png",
    video: "assets/media/02-terraflow-demo.mp4",
    gif: "assets/media/02-terraflow-demo.gif",
gallery: [
      { type: "image", src: "assets/images/terraflow-01-pcb-layout.png", caption: "TerraFlow PCB layout" },
      { type: "image", src: "assets/images/terraflow-02-pcb-routing.png", caption: "PCB routing and copper layers" },
      { type: "image", src: "assets/images/terraflow-03-pcb-render.png", caption: "3D PCB render" },
      { type: "image", src: "assets/images/terraflow-04-controller-board.png", caption: "Controller board prototype" },
      { type: "image", src: "assets/images/terraflow-05-assembled-prototype.png", caption: "Assembled TerraFlow hardware" },
      { type: "image", src: "assets/images/terraflow-06-hardware-test.png", caption: "Hardware testing" },
      { type: "video", src: "assets/media/02-terraflow-demo.mp4", caption: "TerraFlow demonstration" }
    ],
        detail: {
      overview: "A solar-powered remote irrigation system designed to operate irrigation valves at a location away from the user.",
      objective: "Provide remote control of irrigation without requiring a local Wi-Fi connection, while powering the controller from a solar-charged battery system.",
      work: [
        "ESP32-based controller firmware.",
        "A7670C 4G LTE modem for remote communication.",
        "SMS-based valve control.",
        "Four 12V solenoid valves, with firmware ensuring only one valve operates at a time.",
        "60W solar panel and 12V battery-based power arrangement.",
        "Custom modular PCB with separate power rails for valves, 5V and 3.3V electronics."
      ],
      hardware: ["ESP32", "A7670C 4G LTE", "12V solenoid valves", "60W solar panel", "12V 7Ah battery", "Buck converters", "Custom PCB"],
      software: ["Embedded C / Arduino", "AT command-based modem control", "SMS command handling"],
      results: "SMS-based remote valve control was demonstrated. The design was developed for remote agricultural operation.",
      media: "The gallery contains the PCB design stages, controller hardware and a demonstration video."
    },
    github: "https://github.com/WFelixW/TerraFlow"
  },
  "animatronic": {
    number: "03 / 04",
    short: "Animatronic LLM",
    title: "Animatronic Robot with a Local LLM",
    category: "ROBOTICS / LOCAL AI",
    description: "A small animatronic prototype that turns locally generated text responses into audible speech and servo-driven jaw movement.",
    tags: ["LOCAL LLM", "TTS", "ESP32", "SERVOS"],
    image: "assets/images/03-animatronic-cover.png",
    video: "assets/media/04-animatronic-speaking-demo.mp4",
    gif: "assets/media/03-animatronic-demo.gif",
gallery: [
      { type: "image", src: "assets/images/03-animatronic-cover.png", caption: "Animatronic robot prototype" },
      { type: "video", src: "assets/media/04-animatronic-speaking-demo.mp4", caption: "Robot speaking with servo-driven jaw movement" },
      { type: "video", src: "assets/media/03-animatronic-floor-demo.mp4", caption: "Animatronic robot demonstration" },
      { type: "video", src: "assets/media/05-animatronic-jaw-demo.mp4", caption: "Jaw movement demonstration" }
    ],
        detail: {
      overview: "A small interactive animatronic build connecting a locally running language model on a laptop to a physical robot jaw controlled by an ESP32.",
      objective: "Connect text-based AI interaction with audible speech and a physical movement response.",
      work: [
        "Created a simple local LLM setup that responds to user text input.",
        "Displays generated text responses in the laptop terminal.",
        "Uses text-to-speech (TTS) to speak the generated response aloud.",
        "ESP32 receives control commands and drives servo movement.",
        "Servo-driven jaw movement accompanies the spoken response."
      ],
      hardware: ["ESP32", "Servo motor(s)", "Animatronic jaw mechanism", "Laptop / local computer"],
      software: ["Local LLM runtime", "Text-to-speech", "Serial / controller communication", "ESP32 firmware"],
      results: "Demonstrated a complete interaction loop: text input → local model response → terminal output and audible speech → servo-driven jaw movement.",
      media: "The gallery includes one prototype image, a talking-response demonstration and a singing demonstration."
    },
    github: "https://github.com/WFelixW"
  },
  "buck-converter": {
    number: "04 / 04",
    short: "DC-DC Converter",
    title: "Custom 12V to 3.7V Buck Converter with Efficiency Display",
    category: "POWER ELECTRONICS / PCB",
    description: "A compact custom buck-converter module designed to fit a TI C2000 development board, with the C2000 calculating and displaying converter efficiency.",
    tags: ["12V → 3.7V", "TI C2000", "OLED", "CUSTOM PCB"],
    image: "assets/images/04-buck-converter-cover.jpeg",
    video: "",
    gif: "",
    gallery: [
      { type: "image", src: "assets/images/04-buck-converter-cover.jpeg", caption: "Custom buck-converter prototype" }
    ],
    detail: {
      overview: "A custom 12V-to-3.7V buck converter designed as a mechanically aligned companion module for a TI C2000 development board.",
      objective: "Create a compact power-conversion module to run a small drone motor, while using the C2000 controller to calculate and display conversion efficiency.",
      work: [
        "Designed a 12V input to 3.7V output buck-converter module.",
        "Configured the output to power a small drone motor.",
        "Designed the PCB to physically fit the TI C2000 development board, with aligned placement and connections.",
        "Added an OLED display for efficiency information.",
        "Used the C2000 microcontroller to obtain the required measurements and calculate efficiency.",
        "Displayed the calculated efficiency on the OLED."
      ],
      hardware: ["Custom buck-converter PCB", "TI C2000 development board", "OLED display", "Small drone motor", "Voltage/current sensing circuitry"],
      software: ["C2000 firmware", "ADC measurement", "Efficiency calculation", "OLED display code"],
      results: "Demonstrated the converter powering the motor and the C2000 calculating and displaying efficiency. Add measured input/output values and test conditions when available.",
      media: "Show the converter mounted on the C2000 board, top and bottom PCB views, OLED readings and the motor running."
    },
    github: "https://github.com/WFelixW"
  }
};
