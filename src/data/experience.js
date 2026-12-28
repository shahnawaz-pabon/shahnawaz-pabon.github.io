/**
 * Work history and education — read by /experience/ and by the home page's
 * "Experience" and "Right now" sections.
 *
 * ── How to edit this file ──────────────────────────────────────────────────
 *
 * `work` and `education` render in the order written, newest first. Nothing is
 * sorted and no date is parsed, on purpose: formatting a date in the browser
 * and on the server can disagree by a day across time zones, and React reports
 * that as a hydration mismatch. So `period` is free text, written exactly as it
 * should read.
 *
 * A work entry:
 *   role         (required) job title — the heading
 *   company      (required) employer — shown in the accent colour
 *   companyUrl   (optional) link on the company name
 *   location     (optional) shown quietly next to the company
 *   period       (required) e.g. "Mar 2022 – Present"
 *   current      (optional) true for the job you are in now; marks its dot
 *   summary      (optional) one line on the scope of the role
 *   highlights   (optional) array of bullet points; lead with the outcome
 *   projects     (optional) array of { name, points } for roles that span
 *                several distinct projects; rendered as sub-sections
 *   also         (optional) one small line for lesser work, after the projects
 *   stack        (optional) array of short tags, rendered as chips
 *
 * An education entry:
 *   qualification (required) e.g. "M.Sc. High Integrity Systems"
 *   institution   (required) school or university
 *   institutionUrl(optional) link on the institution name
 *   location      (optional)
 *   period        (required) free text, e.g. "2024 – Present"
 *   current       (optional) true while studying
 *   detail        (optional) thesis, focus areas, honours
 *   focus         (optional) array of short tags, rendered as chips
 * ───────────────────────────────────────────────────────────────────────────
 *
 * A plain ES module rather than CommonJS like `config.js` and `projects.js`:
 * only page components import it, so nothing requires it at build time.
 */
/**
 * Total experience, shown on About, /experience/ and the site description.
 * Full-time Mar 2018 – Mar 2024 (6 years) plus TU Darmstadt since Sep 2024.
 * Update `years` and `inGermany` as time passes.
 */
export const totals = {
  years: "8+",
  inGermany: "2+",
};

const experience = {
  work: [
    {
      role: "Student Assistant",
      company: "System Security Lab, TU Darmstadt",
      companyUrl: "https://www.informatik.tu-darmstadt.de/systemsecurity/",
      location: "Darmstadt, Germany · Hybrid",
      period: "Sep 2024 – Present",
      current: true,
      summary: "Security research on EU-funded edge-cloud and IoT projects.",
      projects: [
        {
          name: "ACES — EU-funded secure edge-cloud infrastructure",
          points: [
            "Discovered and exploited multiple critical CVEs in Kubernetes environments to train and harden ML-based threat detection.",
            "Reproduced real attack chains — NGINX Ingress, Log4Shell, service-account token theft, Fluent Bit DoS and HTTP request smuggling.",
            "Ran penetration-testing scenarios including malicious annotation injection and API-server exploitation.",
            "Designed and secured the Kubernetes test infrastructure and built automated security pipelines for vulnerability assessment.",
          ],
        },
        {
          name: "DIOT — Defending IoT",
          points: [
            "Built a real-time traffic-analysis workflow that captures live packets with Scapy, flags malicious activity and retrains models on fresh data.",
            "Automated ML training and prediction as Celery background tasks.",
            "Set up a Home Assistant smart-home testbed with lights, sensors and cameras.",
            "Containerised the environment with Docker and streamlined its deployment pipeline.",
          ],
        },
      ],
      also: "Also built the Hack the Silicon security-challenge site, dashboards and backend for bug statistics across AI models, etc.",
      stack: [
        "Kubernetes",
        "Penetration testing",
        "Python",
        "Scapy",
        "Celery",
        "Docker",
        "IoT",
        "ML threat detection",
      ],
    },
    {
      role: "Senior Software Engineer",
      company: "Ethics Advance Technology Limited",
      companyUrl: "https://www.eatlbd.com/",
      location: "Dhaka, Bangladesh",
      period: "Apr 2022 – Mar 2024",
      summary:
        "Led geospatial and reporting platforms for Bangladesh's government education sector.",
      highlights: [
        "Led a GIS platform with advanced spatial queries, custom layer creation and map visualisation of rivers, institutions and highways.",
        "Built a dynamic report builder that generates reports from 13 government education modules with custom SQL.",
        "Developed geospatial APIs that publish custom layers on OpenStreetMap, and self-hosted GeoServer, OSRM and OpenStreetMap for scale.",
        "Built a Kafka consumer with Node.js and Socket.io for real-time data processing.",
        "Designed the software architecture and Dockerised deployments for consistent releases.",
      ],
      stack: [
        "Spring Boot",
        "React",
        "React Leaflet",
        "GeoServer",
        "PostGIS",
        "MSSQL",
        "OSRM",
        "Kafka",
        "Node.js",
        "Docker",
      ],
    },
    {
      role: "Senior Software Engineer",
      company: "Maya",
      companyUrl: "https://en.wikipedia.org/wiki/Mayalogy",
      location: "Dhaka, Bangladesh",
      period: "Apr 2021 – Mar 2022",
      summary:
        "Backend architecture and core services for the Maya digital-health app.",
      highlights: [
        "Engineered a high-volume push-notification system that sends millions of notifications, using FastAPI, Celery, MongoDB, MQTT and Go.",
        "Designed the backend architecture and APIs for the Maya app's medicine-delivery service in Laravel and Django.",
        "Built a mental-health support chatbot with Rasa.",
        "Introduced Docker and GitHub Actions CI/CD across projects.",
      ],
      stack: [
        "FastAPI",
        "Go",
        "Celery",
        "MongoDB",
        "MQTT",
        "Laravel",
        "Django",
        "Rasa",
        "GitHub Actions",
      ],
    },
    {
      role: "Full-Stack Software Engineer",
      company: "Byte Trek Limited",
      companyUrl: "https://www.bytetrek.com/",
      location: "Dhaka, Bangladesh",
      period: "Mar 2018 – Mar 2021",
      summary:
        "End-to-end product work — from WebRTC servers to mobile apps and NLP.",
      highlights: [
        "Built video, audio and text chat on WebRTC, covering the Node.js server and the Ionic and React Native clients.",
        "Engineered an SMS gateway with push notifications, server and client.",
        "Automated Google My Business review handling: categorisation, suggested replies and name extraction.",
        "Shipped a cross-platform healthcare app and a Dialogflow/Rasa chatbot for SignatureCare ER.",
        "Applied ML to abstractive text summarisation, configured Nginx on Linux servers, and contributed to ERPNext and OpenMRS.",
      ],
      stack: [
        "Node.js",
        "WebRTC",
        "React Native",
        "Ionic",
        "Python",
        "Dialogflow",
        "Nginx",
        "Linux",
      ],
    },
  ],

  education: [
    {
      qualification: "M.Sc. High Integrity Systems",
      institution: "Frankfurt University of Applied Sciences",
      institutionUrl: "https://www.frankfurt-university.de/",
      location: "Frankfurt am Main, Germany",
      period: "In progress",
      current: true,
      detail:
        "Coursework across safety critical systems, advanced IT security, IoT, human machine interface, cloud computing, data analysis, data mining, learning from data and machine learning.",
      focus: [
        "Safety Critical Systems",
        "Advanced IT Security",
        "IoT",
        "Human Machine Interface",
        "Cloud Computing",
        "Data Analysis",
        "Data Mining",
        "Learning from Data",
        "Machine Learning",
      ],
    },
  ],
};

export default experience;
