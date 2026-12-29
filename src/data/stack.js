/**
 * Technologies used at work, in research, in studies or in side projects,
 * grouped by domain — rendered as the "Stack" section on the home page.
 *
 * The order is the order of the layers, from what users see down to what
 * everything runs on. Each layer takes its colour from `--layer-1` to
 * `--layer-7` in tokens.css.
 *
 * Items are backed by a role in `experience.js`, a project in `projects.js`, or
 * the owner's own word (the data science libraries). Never add one on a guess.
 * A new item also needs a logo in `STACK_ICONS` below.
 */
const stack = [
  {
    title: "Frontend & Mobile",
    blurb: "From web apps to app stores.",
    items: [
      "React",
      "React Native",
      "Ionic",
      "WebRTC",
      "TypeScript",
      "Next.js",
    ],
  },
  {
    title: "ML & Conversational AI",
    blurb: "Models that detect and converse.",
    items: [
      "Python",
      "Scapy",
      "ML threat detection",
      "Rasa",
      "Dialogflow",
      "Text summarisation",
    ],
  },
  {
    title: "Data Science",
    blurb: "Libraries for data, models and charts.",
    items: [
      "Python",
      "scikit-learn",
      "PyTorch",
      "TensorFlow",
      "pandas",
      "NumPy",
      "spaCy",
      "Streamlit",
      "Seaborn",
      "Matplotlib",
    ],
  },
  {
    title: "Geospatial",
    blurb: "Maps, layers and routing.",
    items: ["GeoServer", "PostGIS", "OpenStreetMap", "OSRM", "React Leaflet"],
  },
  {
    title: "Backend",
    blurb: "APIs and services that scale.",
    items: [
      "Spring Boot",
      "FastAPI",
      "Django",
      "Laravel",
      "Node.js",
      "Go",
      "Celery",
    ],
  },
  {
    title: "Data & Messaging",
    blurb: "Moving data in real time.",
    items: [
      "PostgreSQL",
      "PostGIS",
      "MSSQL",
      "MongoDB",
      "Kafka",
      "MQTT",
      "Socket.io",
    ],
  },
  {
    title: "Security & Cloud",
    blurb: "Breaking and hardening Kubernetes.",
    items: [
      "Kubernetes",
      "Penetration testing",
      "CVE exploitation",
      "Docker",
      "GitHub Actions",
      "Nginx",
      "Linux",
    ],
  },
];

/** The symbol in static/logos/stack.svg for each technology. */
export const STACK_ICONS = {
  Kubernetes: "kubernetes",
  "Penetration testing": "shield",
  "CVE exploitation": "bug",
  Docker: "docker",
  "GitHub Actions": "githubactions",
  Nginx: "nginx",
  Linux: "linux",
  "Spring Boot": "springboot",
  FastAPI: "fastapi",
  Django: "django",
  Laravel: "laravel",
  "Node.js": "nodedotjs",
  Go: "go",
  Celery: "celery",
  PostgreSQL: "postgresql",
  PostGIS: "pin",
  MSSQL: "database",
  MongoDB: "mongodb",
  Kafka: "apachekafka",
  MQTT: "mqtt",
  "Socket.io": "socketdotio",
  GeoServer: "globe",
  OpenStreetMap: "openstreetmap",
  OSRM: "route",
  "React Leaflet": "leaflet",
  React: "react",
  "React Native": "react",
  Ionic: "ionic",
  WebRTC: "webrtc",
  TypeScript: "typescript",
  "Next.js": "nextdotjs",
  Python: "python",
  Scapy: "network",
  "ML threat detection": "radar",
  Rasa: "rasa",
  Dialogflow: "dialogflow",
  "Text summarisation": "text",
  "scikit-learn": "scikitlearn",
  PyTorch: "pytorch",
  TensorFlow: "tensorflow",
  pandas: "pandas",
  NumPy: "numpy",
  spaCy: "spacy",
  Streamlit: "streamlit",
  Seaborn: "bars",
  Matplotlib: "chart",
};

export default stack;
