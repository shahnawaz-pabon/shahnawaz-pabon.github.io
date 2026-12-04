/**
 * Technologies used in production or research, grouped by domain — rendered
 * as the "Stack" section on the home page.
 *
 * Every item here is backed by a role in `experience.js` or a project in
 * `projects.js`; keep them in step so the home page never claims something the
 * CV does not support.
 */
const stack = [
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
    title: "Geospatial",
    blurb: "Maps, layers and routing.",
    items: ["GeoServer", "PostGIS", "OpenStreetMap", "OSRM", "React Leaflet"],
  },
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
];

export default stack;
