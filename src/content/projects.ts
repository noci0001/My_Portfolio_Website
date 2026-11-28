type ProjectImage = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  title: string;
  context: string;
  domain: string;
  summary: string;
  stack: readonly string[];
  sections: readonly { id?: string; title: string; body: string }[];
  image?: ProjectImage;
  repository?: string;
};

export const projects: readonly Project[] = [
  {
    slug: 'telemetry-compression',
    title: 'Asynchronous telemetry compression',
    context: 'Bosch · Berlin, Germany · 2024',
    domain: 'Backend engineering',
    summary: 'A Rust program that simplifies electric vehicle telemetry before storage, preserving the shape of the signal with fewer samples.',
    stack: ['Rust', 'Tokio', 'InfluxDB', 'MPSC', 'KUKSA.val'],
    image: { src: '/work/telemetry.webp', alt: 'Two traces compare dense input samples with a simplified signal', caption: 'Illustrative signal using synthetic samples.', width: 1200, height: 650 },
    sections: [
      { title: 'Problem', body: 'Electric vehicle fleets produce streams of time-series data. The project explored how to store fewer telemetry points while preserving changes that matter when reading the signal.' },
      { title: 'Technical approach', body: 'I developed an asynchronous Rust program using Tokio, multithreading and multi-producer, single-consumer channels. I implemented the Ramer–Douglas–Peucker algorithm to simplify the series by retaining points that define its shape. The project used InfluxDB and sat within the KUKSA.val ecosystem.' },
      { title: 'Outcome', body: 'I built a program that applied geometric simplification to fleet telemetry before storage. The engineering trade-off was how much detail to preserve while reducing sample volume.' },
    ],
  },
  {
    slug: 'industrial-automation',
    title: 'Industrial automation & applied R&D',
    context: 'GreenWaves Technologies · Italy',
    domain: 'Industrial & applied engineering',
    summary: 'Industrial control software, sensor integration and experimental work across equipment development and microwave engineering.',
    stack: ['Python', 'PLC', 'HMI', 'Data acquisition', 'COMSOL'],
    image: { src: '/work/controls.webp', alt: 'An abstract block diagram connects sensors, control and an operator interface', caption: 'Conceptual illustration of an industrial control system.', width: 1200, height: 650 },
    sections: [
      { title: 'Control systems', body: 'I develop PLC logic and human–machine interfaces for industrial equipment. The work includes integrating sensors and connecting software behaviour with the underlying hardware and control system.' },
      { title: 'Data acquisition and analysis', body: 'I use Python and numerical analysis to work with engineering data, support testing and compare observations with expectations from experiments or simulations.' },
      { id: 'microwave-rd-and-validation', title: 'Microwave R&D and validation', body: 'My work spans RF and microwave engineering, electromagnetic simulation with COMSOL, prototyping and experimental validation. I document observations and collaborate with engineering teams and industrial customers during product development.' },
    ],
  },
  {
    slug: 'smart-city',
    title: 'Interactive climate experience',
    context: '42 Wolfsburg · Volkswagen Smart City · Summer 2023',
    domain: 'Interactive software',
    summary: 'A climate-focused minigame built with a team for a Volkswagen Smart City installation.',
    stack: ['Interactive software', 'Embedded systems', 'OpenCV', 'Software testing'],
    sections: [
      { title: 'Context', body: 'The team built an interactive installation around a climate-focused game. The challenge was to communicate an idea through a short experience visitors could engage with directly.' },
      { title: 'Contribution', body: 'I contributed to development of the minigame as a freelance full stack developer through 42 Wolfsburg. The wider project involved Python, C++, Rust, OpenCV, embedded systems and collaborative testing.' },
      { title: 'Outcome', body: 'The team developed a playable minigame for the installation, bringing software development and physical interaction into the same experience.' },
    ],
  },
  {
    slug: 'efferus',
    title: 'Digital publishing platform',
    context: 'Efferus Forlag · Oslo, Norway · 2022–2023',
    domain: 'Web engineering',
    summary: 'A Norwegian editorial platform for permaculture, agriculture and nature, with modular article pages and a custom PDF reader.',
    stack: ['JavaScript', 'React', 'HTML & CSS', 'Mailchimp', 'Netlify'],
    repository: 'https://github.com/noci0001/Final_Efferus',
    image: { src: '/work/efferus.webp', alt: 'The Efferus publishing site showing its green navigation and editorial features', caption: 'Historical screenshot from the portfolio archive.', width: 1200, height: 369 },
    sections: [
      { title: 'Context', body: 'The platform gave readers access to a large, established collection of articles on permaculture, agriculture and nature. New features had to fit the existing editorial site and its content.' },
      { title: 'Contribution', body: 'I maintained and improved the codebase, debugged and tested changes, managed data and worked on modular article pages, a custom online PDF reader and a Mailchimp newsletter integration. I also contributed to interface design and deployment.' },
      { title: 'Outcome', body: 'The work added ways to read documents and navigate editorial material while extending a platform already in use.' },
    ],
  },
  {
    slug: 'webserv',
    title: 'Webserv',
    context: '42 Wolfsburg · Collaborative project',
    domain: 'Systems programming',
    summary: 'A C++98 HTTP server built from scratch, with work on HTTP request parsing and the example web content.',
    stack: ['C++98', 'HTTP', 'Sockets', 'Request parsing'],
    repository: 'https://github.com/noci0001/42_Webserv',
    sections: [
      { title: 'Problem', body: 'Build an HTTP server that handles network connections and turns incoming request bytes into usable HTTP messages.' },
      { title: 'Contribution', body: 'My area was request parsing and the frontend content used to exercise the server. The team implemented a C++98 server with socket handling, connection state and an event loop based on select().' },
      { title: 'Outcome', body: 'The repository contains the server, example configurations and web roots used to exercise request handling.' },
    ],
  },
  {
    slug: 'minishell',
    title: 'Minishell',
    context: '42 Wolfsburg · Collaborative project',
    domain: 'Systems programming',
    summary: 'An interactive Unix shell in C that implements core Bash-style behaviour with tokenisation, expansion, redirections and pipelines.',
    stack: ['C', 'Parsing', 'POSIX processes', 'Pipes'],
    repository: 'https://github.com/noci0001/42_Minishell',
    sections: [
      { title: 'Problem', body: 'Implement the interactive behaviour of a small Unix shell in C, from accepting command text to executing pipelines.' },
      { title: 'Technical approach', body: 'We divided the program into input parsing and command execution. The shell tokenises input, handles quoting and environment expansion, and supports built-ins, redirections, here-documents, pipes and signals.' },
      { title: 'Engineering takeaway', body: 'A shell needs a clean boundary between parsing and execution. Process handling and file descriptor management depend on the parser preserving the meaning of the original input.' },
    ],
  },
  {
    slug: 'philosophers',
    title: 'Philosophers',
    context: '42 Wolfsburg · Concurrency exercise',
    domain: 'Systems programming',
    summary: 'A C implementation of the Dining Philosophers problem using POSIX threads and mutexes to coordinate shared resources.',
    stack: ['C', 'POSIX threads', 'Mutexes', 'Concurrency'],
    repository: 'https://github.com/noci0001/42_philosophers',
    sections: [
      { title: 'Problem', body: 'Simulate concurrent actors that compete for a fixed set of resources while tracking meals and starvation deadlines.' },
      { title: 'Technical approach', body: 'The public implementation uses POSIX threads and mutexes to coordinate access to forks and shared state. The simulation monitors timing alongside resource use.' },
      { title: 'Engineering takeaway', body: 'This exercise illustrates the interaction between lock ordering, timing and resource contention. These concerns are easier to see when each actor has a small, observable state machine.' },
    ],
  },
  {
    slug: 'fractol',
    title: 'Fractol',
    context: '42 Wolfsburg · Graphics project',
    domain: 'Computational graphics',
    summary: 'An interactive C renderer for exploring Mandelbrot, Julia and Burning Ship fractals.',
    stack: ['C', 'MiniLibX', 'Complex numbers', 'Rendering'],
    repository: 'https://github.com/noci0001/42_FRACTOL',
    image: { src: '/work/fractol.webp', alt: 'A Mandelbrot set rendered by the Fractol program', caption: 'Mandelbrot render from the project repository.', width: 1100, height: 830 },
    sections: [
      { title: 'Problem', body: 'Turn iterative formulas over complex numbers into images that can be explored with pan, zoom and adjustable iteration depth.' },
      { title: 'Technical approach', body: 'I used C and MiniLibX to render escape-time fractals. Each image pixel maps to a point in the complex plane, and the iteration result determines its colour.' },
      { title: 'Engineering takeaway', body: 'The rendered image makes it possible to compare how iteration depth changes both visual detail and the amount of computation per pixel.' },
    ],
  },
  {
    slug: 'johnsons',
    title: 'Johnsons restaurant website',
    context: 'Johnsons · Freelance · Netherlands',
    domain: 'Web engineering',
    summary: 'A React website built from scratch for a restaurant in Vlissingen, with menus and a reservation link in the navigation.',
    stack: ['React', 'JavaScript', 'CSS', 'Netlify'],
    repository: 'https://github.com/noci0001/Restaurant_Website_Johnsons_Vlissingen',
    image: { src: '/work/johnsons.webp', alt: 'The Johnsons restaurant home page with its historical branding', caption: 'Historical screenshot from the public project repository.', width: 1100, height: 556 },
    sections: [
      { title: 'Contribution', body: 'I built the restaurant website from scratch in React, presenting the restaurant, its menus and photography alongside a reservation link in the navigation.' },
      { title: 'Outcome', body: 'The public repository includes the source and screenshots of the deployed restaurant site.' },
    ],
  },
];

export const foundations = [
  { title: 'Webserv', description: 'HTTP and networking', project: 'webserv' },
  { title: 'CPP Modules', description: 'Object-oriented programming', repository: 'https://github.com/noci0001/Object-Oriented-Practice' },
  { title: 'Minishell', description: 'Unix shell and process management', project: 'minishell' },
  { title: 'Philosophers', description: 'Threads, mutexes and resource contention', project: 'philosophers' },
  { title: 'Cub3D', description: 'Raycasting and real-time graphics', repository: 'https://github.com/thedatab0y/cub3D' },
  { title: 'Pipex', description: 'Unix pipes, processes and redirections', repository: 'https://github.com/noci0001/42_Pipex' },
  { title: 'Push Swap', description: 'Sorting with constrained operations' },
  { title: 'Fractol', description: 'Mathematical visualisation', project: 'fractol' },
  { title: 'Born2beroot', description: 'Linux system administration and virtual machines' },
  { title: 'Get Next Line', description: 'File descriptors and buffered input' },
  { title: 'FT Printf', description: 'Formatted output in C' },
  { title: 'Libft', description: 'Reusable C library functions', repository: 'https://github.com/noci0001/42_Libft' },
];

export const [telemetry, industrial, ...additionalProjects] = projects;
