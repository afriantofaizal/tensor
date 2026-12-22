import type { StaticImageData } from "next/image";

import assets from "@/src/assets/assets";

export interface ProductFeature {
  title: string;
  description: string;
}

export interface ProductDetail {
  /** URL segment: /products/[slug] */
  slug: string;
  /** Solution category shown above the title, e.g. "Biometric solutions" */
  solution: string;
  title: string;
  /** One line for lists: what the system does and where it applies */
  summary: string;
  description: string;
  image: StaticImageData;
  features: ProductFeature[];
}

// Copy taken from the Figma product pages (Product - 1 to Product - 13)
export const productDetails: ProductDetail[] = [
  {
    slug: "biometric-recognition",
    solution: "Biometric solutions",
    title: "Biometric Recognition and Detection Analysis System",
    summary:
      "Identifies people in real time from photos and live video by matching faces against your databases and watch lists, several faces at once.",
    description:
      "An advanced solution that detects and identifies individuals in real time from photos and digital video. It uses the latest facial recognition technology and compares facial features against a comprehensive database to deliver fast, accurate results. It can detect multiple faces at once, integrate directly with video feeds, and identify suspects on important watch lists, such as crime and no-fly databases.",
    image: assets.product_1,
    features: [
      {
        title: "Real-Time Identification",
        description:
          "Identify individuals instantly, even in high-pressure environments",
      },
      {
        title: "Advanced Forensic Tools",
        description: "Enhance and clarify images and videos with precision",
      },
      {
        title: "Photogrammetry Analysis",
        description: "Accurately measure and analyze facial features",
      },
      {
        title: "Advanced Processing Technology",
        description: "Powerful image and video processing",
      },
      {
        title: "Movement Pattern Monitoring",
        description: "Reliable tracking of human movement in crowded areas",
      },
      {
        title: "Threat Detection",
        description: "Quickly identify potential threats",
      },
      {
        title: "Organized Surveillance",
        description: "Covert monitoring in sensitive environments",
      },
      {
        title: "Advanced Identification",
        description:
          "Works on faces partially covered by beards, glasses, scarves or hats",
      },
    ],
  },
  {
    slug: "image-enhancement",
    solution: "Intelligence solutions",
    title: "Image Enhancement and Forensic Analysis",
    summary:
      "Clarifies and enhances CCTV footage, live streams and images, with lens correction, filters and photogrammetry tools for detailed review.",
    description:
      "Designed to enhance quality, clarify details and analyze video and images in depth with a high level of accuracy. The system runs on purpose-built, optimized hardware with high-performance graphics processing, so analysis is fast, stable and reliable, supporting both day-to-day operations and decision-making.",
    image: assets.product_2,
    features: [
      {
        title: "Live Video Streams and Recordings",
        description: "Works with a wide range of video formats",
      },
      {
        title: "Flexible Video Processing",
        description:
          "Apply different filter settings to each part of the video frame",
      },
      {
        title: "Advanced Video Playback Function",
        description: "Includes audio support for more complete review",
      },
      {
        title: "Integrated Image/Video Filters",
        description: "Improve recordings, even low-quality ones",
      },
      {
        title: "Real-Time Lens Correction Support",
        description: "Correct lens distortion in video instantly",
      },
      {
        title: "Real-Time Video Preview for Filters/Plug-ins",
        description: "See the effect of each filter immediately",
      },
      {
        title: "Integrated Photogrammetry Tools",
        description:
          "Capture biometric and crime scene measurements with precision",
      },
      {
        title: "Combination of Multiple Video Angles",
        description:
          "Combine two or more videos recorded from different perspectives",
      },
      {
        title: "CCTV Video Playback Support",
        description:
          "Includes geographic matching for accurate location identification",
      },
    ],
  },
  {
    slug: "analytic-video",
    solution: "Intelligence solutions",
    title: "Analytic Video for Real-Time Threat Detection",
    summary:
      "Applies deep learning to the cameras you already have: it classifies objects, analyses set areas and summarizes long recordings so footage is searchable.",
    description:
      "Our video analytics platform uses deep learning to make video searchable, actionable and measurable. Built on a blend of computer vision and artificial intelligence (AI), it improves safety, security and operational efficiency by getting far more out of your existing surveillance cameras.",
    image: assets.product_3,
    features: [
      {
        title: "Object Classification",
        description:
          "Sorts objects by predefined criteria such as shape, size, color or object type, so users can quickly group and find the objects they need. This strengthens video analysis for security, surveillance and data management.",
      },
      {
        title: "Area Specific Analysis",
        description:
          "Focuses analysis on selected areas of the frame, so only relevant activity is analyzed. This improves both efficiency and accuracy, and suits surveillance tailored to a specific site.",
      },
      {
        title: "Rapid Video Summarization",
        description:
          "Condenses hours of footage into a few minutes that highlight key events and activity, so users can review what matters without watching the whole recording.",
      },
    ],
  },
  {
    slug: "automatic-number-plate-recognition",
    solution: "Surveillance solutions",
    title: "Automatic Number Plate Recognition System",
    summary:
      "Reads vehicle number plates in real time using OCR (optical character recognition), logs every entry and exit, and controls vehicle access.",
    description:
      "The Automatic Number Plate Recognition (ANPR) System is a cutting-edge solution designed to enhance security, streamline access control, and improve traffic management. It captures and reads vehicle number plates automatically in real time, so vehicles can be identified and tracked quickly as they enter or leave a designated area.",
    image: assets.product_4,
    features: [
      {
        title: "Real-Time OCR Data Processing",
        description:
          "Recognizes and records license plates instantly and accurately",
      },
      {
        title: "Vehicle Entry and Exit Logging",
        description:
          "Logs and generates detailed reports of vehicles entering and exiting the premises",
      },
      {
        title: "Vehicle Database & Access Control",
        description:
          "Flags unauthorized vehicles and grants access to authorized ones",
      },
    ],
  },
  {
    slug: "cctv-surveillance",
    solution: "Surveillance solutions",
    title: "CCTV Surveillance and Video Analytics",
    summary:
      "Digital CCTV recording for industrial and commercial sites, from one building to many locations, with motion alerts, video analytics, access control and facial recognition.",
    description:
      "Our digital recording system delivers CCTV for industrial, commercial and residential sites, including large operations across multiple locations. By integrating video monitoring with access control and facial recognition, it improves both security and operational efficiency. The solution is scalable, customizable and meets high standards for health, safety and security monitoring.",
    image: assets.product_5,
    features: [
      {
        title: "Real-Time Video Monitoring",
        description:
          "Monitor live video feeds to spot security threats and follow operations in real time, so your team can respond immediately",
      },
      {
        title: "Facial Recognition Integration",
        description:
          "Identify individuals with facial recognition, so only authorized people can enter restricted areas",
      },
      {
        title: "Advanced Video Analytics",
        description:
          "Use intelligent video analytics to identify patterns, detect suspicious activity and give security staff actionable insights",
      },
      {
        title: "Access Control Integration",
        description:
          "Automate access control so only authorized personnel can enter restricted areas",
      },
      {
        title: "Rapid Deployment with RDAPS",
        description:
          "Quickly deploy an integrated asset protection system that deters crime and supports law enforcement with evidence capture and reporting",
      },
      {
        title: "Motion Detection Alerts",
        description:
          "Get immediate alerts when movement is detected in sensitive areas, so it can be investigated promptly",
      },
    ],
  },
  {
    slug: "cctv-monitoring",
    solution: "Surveillance solutions",
    title: "CCTV Monitoring System with Threat Detection",
    summary:
      "Adds real-time face recognition and threat detection to the cameras you already have, from many brands, with an encrypted facial database.",
    // TODO: Figma reused the Analytic Video copy here; this description is written from the features below, confirm with the client
    description:
      "A CCTV monitoring system that adds real-time face recognition and threat detection to your existing cameras. It works with hardware from many brands, keeps a secure facial database and encrypts recorded data, so you can spot known threats quickly without replacing your infrastructure.",
    image: assets.product_6,
    features: [
      {
        title: "High-Accuracy Face Recognition",
        description:
          "Identifies and matches faces in real time with high precision, making surveillance more effective",
      },
      {
        title: "Multivendor Compatibility",
        description:
          "Works with CCTV hardware from many brands, so deployments stay flexible and scalable",
      },
      {
        title: "Biometric Database Management",
        description:
          "Manage and securely store a comprehensive facial database",
      },
      {
        title: "Data Encryption for Security",
        description: "Encrypts recorded and stored data to protect privacy",
      },
    ],
  },
  {
    slug: "area-movement-tracking",
    solution: "Surveillance solutions",
    title: "Area Movement Tracking System",
    summary:
      "Tracks people, devices and assets indoors in real time over Bluetooth Low Energy (BLE) beacons, and flags unusual movement or area access, without extensive wiring.",
    description:
      "The Area Movement Tracking System is a wireless solution that uses Bluetooth Low Energy (BLE) to track people, devices and assets indoors in real time. BLE allows accurate, efficient monitoring without extensive wiring or complex infrastructure. A network of BLE beacons, sensors and receivers exchanges radio signals to track and update the location of each object in real time.",
    image: assets.product_7,
    features: [
      {
        title: "Individual Movement Tracking",
        description:
          "Monitors and tracks the movement of specific individuals within a designated area",
      },
      {
        title: "Area Access and Anomaly Detection",
        description:
          "Detects and restricts entry to sensitive or restricted zones, giving you tighter control over critical areas",
      },
    ],
  },
  {
    slug: "access-control",
    solution: "Biometric solutions",
    title: "Access Control for Enhanced Real-Time Security",
    summary:
      "Controls electronic doors, barriers and gates with smart cards or biometrics, including face recognition, and logs every entry.",
    description:
      "The Access Control System gives you full control over the security of your premises by managing electronic doors, barriers and gates precisely. Using authentication methods such as smart cards and biometrics, including facial recognition, it ensures that only authorized people can gain access.",
    image: assets.product_8,
    features: [
      {
        title: "Multi-Method Authentication",
        description:
          "Supports smart cards and biometrics, including facial recognition and fingerprint scanning, for secure and flexible access control",
      },
      {
        title: "Access Logs and Reporting",
        description:
          "Keeps detailed records of access activity, including timestamps, user identities and access points, to support audits and analysis",
      },
      {
        title: "24/7 Monitoring and Control",
        description:
          "Manages access and monitors activity around the clock, keeping your premises secure at all times",
      },
      {
        title: "Real-Time Alerts and Notifications",
        description:
          "Sends instant alerts on unauthorized access attempts, so potential breaches get an immediate response",
      },
    ],
  },
  {
    slug: "digital-visitor-registration",
    solution: "Intelligence solutions",
    title: "Digital Visitor Registration System",
    summary:
      "Replaces paper logbooks: visitors check in with a photo, meetings are scheduled ahead, and every visit is recorded. For offices, institutions, government facilities and events.",
    description:
      "The Digital Visitor Registration System is a modern solution for secure and efficient visitor management. It registers and tracks visitors in real time, speeds up check-in with an easy-to-use interface and replaces manual logbooks. With integrated security systems, automated notifications and digital visitor records, it suits offices, institutions, government facilities and events.",
    image: assets.product_9,
    features: [
      {
        title: "Visitor & Meeting History Tracking",
        description:
          "Record guest visits and look up past meetings in one place",
      },
      {
        title: "Meeting Scheduling with Visitors",
        description:
          "Schedule meetings with visitors in advance for smoother coordination",
      },
      {
        title: "Visitor Photo Registration",
        description:
          "Capture and store a photo of each visitor for stronger security",
      },
    ],
  },
  {
    slug: "biometric-time-attendance",
    solution: "Biometric solutions",
    title: "Biometric Time and Attendance Systems",
    summary:
      "Records staff attendance by fingerprint or face, prevents time fraud, and sends real-time records to payroll and HR systems.",
    description:
      "Biometric Time and Attendance Systems manage employee attendance reliably using biometric identifiers such as fingerprints or facial recognition. The system tracks time accurately, prevents time fraud and updates attendance records in real time. Integrated with payroll and HR systems, it helps organizations improve productivity, strengthen security and simplify workforce management.",
    image: assets.product_10,
    features: [
      {
        title: "Accurate Time Tracking",
        description:
          "Biometric authentication keeps employee attendance records precise and reliable",
      },
      {
        title: "Fraud Prevention",
        description:
          "Verifies each person's identity, preventing buddy punching and unauthorized access",
      },
      {
        title: "Real-Time Data",
        description:
          "Records attendance instantly, so managers can see workforce activity in real time",
      },
      {
        title: "Seamless System Integration",
        description:
          "Integrates with payroll and HR systems to automate salary and attendance processing",
      },
      {
        title: "Improved Efficiency",
        description:
          "Cuts manual data entry and administrative work, raising overall productivity",
      },
    ],
  },
  {
    slug: "inventory-management",
    solution: "Intelligence solutions",
    title: "Inventory Management and Monitoring System",
    summary:
      "Tracks stock levels, locations and movements in real time with barcode scanning, reducing stockouts, overstocking and misplaced assets.",
    description:
      "The Inventory Management and Monitoring System helps businesses manage and track their inventory in real time. It automates inventory control for greater accuracy and efficiency. With real-time tracking, businesses can monitor stock levels, locations and movements easily, reducing the risk of stockouts, overstocking and misplaced assets.",
    image: assets.product_11,
    features: [
      {
        title: "New Item Addition",
        description: "Add new items to the inventory database quickly",
      },
      {
        title: "Stock Monitoring and Historical Data",
        description:
          "Track current stock levels and review historical data to spot trends",
      },
      {
        title: "Inflow and Outflow Tracking",
        description: "Record and monitor all incoming and outgoing stock",
      },
      {
        title: "Barcode Scanning Support",
        description: "Scan barcodes to record and manage inventory much faster",
      },
    ],
  },
  {
    slug: "fire-disaster-alert",
    solution: "Surveillance solutions",
    title: "Fire Disaster Alert System",
    summary:
      "Detects fire and other emergencies with smoke and heat sensors, and sends alerts the moment they occur.",
    description:
      "The Fire Disaster Alert System improves fire safety and disaster management through real-time monitoring, immediate detection and instant alerts. Using fire detection technologies, including smoke and heat sensors, it identifies fire hazards and other emergencies as soon as they occur.",
    image: assets.product_12,
    features: [
      {
        title: "Real-Time Fire Identification",
        description:
          "Advanced sensors and detection algorithms identify fire hazards immediately and trigger alerts for a fast response",
      },
      {
        title: "Multiple Disaster Detection",
        description:
          "Also detects other hazards such as smoke, heat and structural damage, for complete disaster management",
      },
      {
        title: "Scalability and Flexibility",
        description:
          "Scales to cover large buildings, facilities or entire campuses, and adapts to the needs of each site",
      },
    ],
  },
  {
    slug: "eo-ir-multi-sensor-observation",
    solution: "EO/IR solutions",
    title: "EO/IR Multi-Sensor Observation System",
    summary:
      "Pairs electro-optical (visible) and infrared thermal cameras so operators can watch perimeters day and night, including in low light, from one interface.",
    // TODO: Figma marks this copy as a sample; confirm the final product copy with the client
    description:
      "A dual-sensor observation system combining electro-optical imaging and infrared thermal sensing for day and night situational awareness. Operators can switch between visible and thermal views to monitor perimeters, assess activity in low light, and support surveillance and reconnaissance from a unified interface.",
    image: assets.product_13,
    features: [
      {
        title: "Day and Night Observation",
        description:
          "Combine visible-light imaging with thermal sensing to maintain situational awareness as lighting conditions change.",
      },
      {
        title: "Multi-Sensor Viewing",
        description:
          "Switch between electro-optical and infrared views to help operators assess activity across monitored areas.",
      },
      {
        title: "Integrated Operator Control",
        description:
          "Manage camera direction and review sensor feeds from a unified interface for coordinated monitoring.",
      },
    ],
  },
];

export const getProductBySlug = (slug: string) =>
  productDetails.find((product) => product.slug === slug);

/** Other products in the same solution category, for the "related" list */
export const getRelatedProducts = (product: ProductDetail) =>
  productDetails.filter(
    (p) => p.solution === product.solution && p.slug !== product.slug,
  );
