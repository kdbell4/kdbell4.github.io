export const ppgProject = {
  title: 'PPG Heart-rate Monitor', href: '/ppg-vitals-monitor/',
  image: '/ppg-vitals-monitor/assets/enclosure-board.webp',
  imageAlt: 'Assembled PPG sensor board in its 3D-printed enclosure',
  description: 'I designed and built a fingertip pulse sensor with a custom analog front end, a Teensy 4.0, and a 3D-printed enclosure.',
  meta: 'June - Oct. 2026', tags: ['Analog design', 'KiCad', 'SolidWorks', 'C++'],
  github: 'kdbell4/PPG-Vitals-Monitor',
};

export const projects = [
  ppgProject,
  {
    title: 'Hazard Detector', href: '/hazard-detector/',
    image: '/hazard-detector/assets/poster.jpg',
    imageAlt: 'Night bike path with the road surface outlined by MobileSAM',
    description: 'Real-time hazard detection for e-scooters. I built MobileSAM road segmentation so alerts fire for objects in the rider’s path.',
    meta: 'Spring 2026 · IEEE team project', tags: ['Computer vision', 'YOLOv8', 'MobileSAM', 'OpenCV'],
    github: 'kdbell4/hazard-detector',
  },
];
