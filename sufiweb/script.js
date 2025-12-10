<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>PixelPulse Portfolio | Senior UI/UX Engineer</title>
    <link rel="stylesheet" href="style.css">
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://unpkg.com/feather-icons"></script>
    <script src="https://cdn.jsdelivr.net/npm/feather-icons/dist/feather.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.11.4/gsap.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.11.4/ScrollTrigger.min.js"></script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
</head>
<body class="bg-gray-900 text-white overflow-x-hidden">
    <!-- Animated Background Particles -->
    <div id="particles-js" class="fixed inset-0 -z-10"></div>
    
    <!-- Navigation Component -->
    <custom-navbar></custom-navbar>
    
    <!-- Hero Section -->
    <section id="hero" class="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div class="absolute inset-0 bg-gradient-to-br from-purple-900 via-indigo-800 to-blue-900 opacity-80"></div>
        <div class="container mx-auto px-6 relative z-10">
            <div class="flex flex-col lg:flex-row items-center justify-between">
                <div class="lg:w-1/2 mb-16 lg:mb-0">
                    <h1 class="text-5xl md:text-7xl font-bold mb-6 neon-text">
                        <span class="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500">
                            Hello, I'm Alex
                        </span>
                    </h1>
                    <h2 class="text-3xl md:text-5xl font-semibold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                        Senior UI/UX Engineer
                    </h2>
                    <p class="text-lg md:text-xl mb-10 text-gray-300 max-w-lg">
                        Crafting immersive digital experiences with cutting-edge animations and pixel-perfect interfaces.
                    </p>
                    <div class="flex flex-wrap gap-4">
                        <a href="#contact" class="px-8 py-3 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full font-medium hover:shadow-lg hover:shadow-pink-500/30 transition-all duration-300 transform hover:scale-105">
                            Hire Me
                        </a>
                        <a href="#" class="px-8 py-3 border-2 border-cyan-400 text-cyan-400 rounded-full font-medium hover:bg-cyan-400 hover:bg-opacity-10 transition-all duration-300 transform hover:scale-105">
                            Download CV
                        </a>
                    </div>
                </div>
                <div class="lg:w-1/2 flex justify-center">
                    <div class="relative">
                        <div class="absolute -inset-4 rounded-3xl bg-gradient-to-r from-pink-500 to-purple-600 blur-lg opacity-75 animate-pulse"></div>
                        <div class="relative bg-gray-800 rounded-2xl p-2">
                            <img src="http://static.photos/technology/640x360/42" alt="Developer Illustration" class="rounded-xl w-full max-w-md">
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
            <a href="#about" class="text-white">
                <i data-feather="chevron-down" class="w-10 h-10"></i>
            </a>
        </div>
    </section>

    <!-- About Section -->
    <section id="about" class="py-20 bg-gray-900/50 backdrop-blur-lg">
        <div class="container mx-auto px-6">
            <h2 class="text-4xl font-bold text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                About Me
            </h2>
            
            <div class="flex flex-col lg:flex-row items-center gap-12">
                <div class="lg:w-1/3 flex justify-center">
                    <div class="relative group">
                        <div class="absolute -inset-1 bg-gradient-to-r from-pink-600 to-purple-600 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-200 animate-spin-slow"></div>
                        <div class="relative bg-gray-800 rounded-full p-1">
                            <img src="http://static.photos/people/640x360/123" alt="Profile" class="rounded-full w-64 h-64 object-cover border-4 border-gray-800">
                        </div>
                    </div>
                </div>
                
                <div class="lg:w-2/3">
                    <div class="glass-card p-8 rounded-2xl">
                        <h3 class="text-2xl font-bold mb-4">UI/UX Engineer & Creative Developer</h3>
                        <p class="text-gray-300 mb-6">
                            With 7+ years of experience in crafting digital experiences, I specialize in creating visually stunning, 
                            highly interactive web applications. My passion lies in blending aesthetics with functionality to deliver 
                            seamless user experiences.
                        </p>
                        
                        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                            <div class="stat-card">
                                <div class="text-4xl font-bold text-cyan-400 counter" data-target="120">0</div>
                                <div class="text-gray-400">Projects</div>
                            </div>
                            <div class="stat-card">
                                <div class="text-4xl font-bold text-pink-500 counter" data-target="8">0</div>
                                <div class="text-gray-400">Years Exp</div>
                            </div>
                            <div class="stat-card">
                                <div class="text-4xl font-bold text-purple-500 counter" data-target="50">0</div>
                                <div class="text-gray-400">Clients</div>
                            </div>
                            <div class="stat-card">
                                <div class="text-4xl font-bold text-yellow-400 counter" data-target="15">0</div>
                                <div class="text-gray-400">Awards</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Skills Section -->
    <section id="skills" class="py-20 bg-gradient-to-br from-gray-900 to-gray-800">
        <div class="container mx-auto px-6">
            <h2 class="text-4xl font-bold text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                My Skills
            </h2>
            
            <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                <!-- Frontend Skills -->
                <div class="skill-category">
                    <h3 class="text-xl font-semibold mb-4 text-cyan-400">Frontend</h3>
                    <div class="space-y-3">
                        <div class="skill-item" data-percent="95">
                            <div class="flex justify-between mb-1">
                                <span>React</span>
                                <span class="skill-percent">0%</span>
                            </div>
                            <div class="skill-bar h-2 bg-gray-700 rounded-full">
                                <div class="skill-progress h-full bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"></div>
                            </div>
                        </div>
                        <div class="skill-item" data-percent="90">
                            <div class="flex justify-between mb-1">
                                <span>Vue.js</span>
                                <span class="skill-percent">0%</span>
                            </div>
                            <div class="skill-bar h-2 bg-gray-700 rounded-full">
                                <div class="skill-progress h-full bg-gradient-to-r from-purple-400 to-pink-500 rounded-full"></div>
                            </div>
                        </div>
                        <div class="skill-item" data-percent="85">
                            <div class="flex justify-between mb-1">
                                <span>Tailwind</span>
                                <span class="skill-percent">0%</span>
                            </div>
                            <div class="skill-bar h-2 bg-gray-700 rounded-full">
                                <div class="skill-progress h-full bg-gradient-to-r from-green-400 to-teal-500 rounded-full"></div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Backend Skills -->
                <div class="skill-category">
                    <h3 class="text-xl font-semibold mb-4 text-purple-400">Backend</h3>
                    <div class="space-y-3">
                        <div class="skill-item" data-percent="85">
                            <div class="flex justify-between mb-1">
                                <span>Node.js</span>
                                <span class="skill-percent">0%</span>
                            </div>
                            <div class="skill-bar h-2 bg-gray-700 rounded-full">
                                <div class="skill-progress h-full bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full"></div>
                            </div>
                        </div>
                        <div class="skill-item" data-percent="80">
                            <div class="flex justify-between mb-1">
                                <span>Python</span>
                                <span class="skill-percent">0%</span>
                            </div>
                            <div class="skill-bar h-2 bg-gray-700 rounded-full">
                                <div class="skill-progress h-full bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full"></div>
                            </div>
                        </div>
                        <div class="skill-item" data-percent="75">
                            <div class="flex justify-between mb-1">
                                <span>PHP</span>
                                <span class="skill-percent">0%</span>
                            </div>
                            <div class="skill-bar h-2 bg-gray-700 rounded-full">
                                <div class="skill-progress h-full bg-gradient-to-r from-pink-400 to-red-500 rounded-full"></div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Design Skills -->
                <div class="skill-category">
                    <h3 class="text-xl font-semibold mb-4 text-pink-400">Design</h3>
                    <div class="space-y-3">
                        <div class="skill-item" data-percent="90">
                            <div class="flex justify-between mb-1">
                                <span>Figma</span>
                                <span class="skill-percent">0%</span>
                            </div>
                            <div class="skill-bar h-2 bg-gray-700 rounded-full">
                                <div class="skill-progress h-full bg-gradient-to-r from-red-400 to-pink-500 rounded-full"></div>
                            </div>
                        </div>
                        <div class="skill-item" data-percent="85">
                            <div class="flex justify-between mb-1">
                                <span>Adobe XD</span>
                                <span class="skill-percent">0%</span>
                            </div>
                            <div class="skill-bar h-2 bg-gray-700 rounded-full">
                                <div class="skill-progress h-full bg-gradient-to-r from-purple-400 to-indigo-500 rounded-full"></div>
                            </div>
                        </div>
                        <div class="skill-item" data-percent="80">
                            <div class="flex justify-between mb-1">
                                <span>Photoshop</span>
                                <span class="skill-percent">0%</span>
                            </div>
                            <div class="skill-bar h-2 bg-gray-700 rounded-full">
                                <div class="skill-progress h-full bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full"></div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Database Skills -->
                <div class="skill-category">
                    <h3 class="text-xl font-semibold mb-4 text-green-400">Database</h3>
                    <div class="space-y-3">
                        <div class="skill-item" data-percent="85">
                            <div class="flex justify-between mb-1">
                                <span>MongoDB</span>
                                <span class="skill-percent">0%</span>
                            </div>
                            <div class="skill-bar h-2 bg-gray-700 rounded-full">
                                <div class="skill-progress h-full bg-gradient-to-r from-green-400 to-teal-500 rounded-full"></div>
                            </div>
                        </div>
                        <div class="skill-item" data-percent="80">
                            <div class="flex justify-between mb-1">
                                <span>PostgreSQL</span>
                                <span class="skill-percent">0%</span>
                            </div>
                            <div class="skill-bar h-2 bg-gray-700 rounded-full">
                                <div class="skill-progress h-full bg-gradient-to-r from-indigo-400 to-purple-500 rounded-full"></div>
                            </div>
                        </div>
                        <div class="skill-item" data-percent="75">
                            <div class="flex justify-between mb-1">
                                <span>MySQL</span>
                                <span class="skill-percent">0%</span>
                            </div>
                            <div class="skill-bar h-2 bg-gray-700 rounded-full">
                                <div class="skill-progress h-full bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full"></div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Tools -->
                <div class="skill-category">
                    <h3 class="text-xl font-semibold mb-4 text-yellow-400">Tools</h3>
                    <div class="space-y-3">
                        <div class="skill-item" data-percent="90">
                            <div class="flex justify-between mb-1">
                                <span>Git</span>
                                <span class="skill-percent">0%</span>
                            </div>
                            <div class="skill-bar h-2 bg-gray-700 rounded-full">
                                <div class="skill-progress h-full bg-gradient-to-r from-orange-400 to-red-500 rounded-full"></div>
                            </div>
                        </div>
                        <div class="skill-item" data-percent="85">
                            <div class="flex justify-between mb-1">
                                <span>Docker</span>
                                <span class="skill-percent">0%</span>
                            </div>
                            <div class="skill-bar h-2 bg-gray-700 rounded-full">
                                <div class="skill-progress h-full bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full"></div>
                            </div>
                        </div>
                        <div class="skill-item" data-percent="80">
                            <div class="flex justify-between mb-1">
                                <span>AWS</span>
                                <span class="skill-percent">0%</span>
                            </div>
                            <div class="skill-bar h-2 bg-gray-700 rounded-full">
                                <div class="skill-progress h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Projects Section -->
    <section id="projects" class="py-20 bg-gray-900/50 backdrop-blur-lg">
        <div class="container mx-auto px-6">
            <h2 class="text-4xl font-bold text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                Featured Projects
            </h2>
            
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <!-- Project 1 -->
                <div class="project-card group">
                    <div class="project-image-container">
                        <img src="http://static.photos/technology/640x360/101" alt="E-commerce Platform" class="project-image">
                        <div class="project-overlay">
                            <div class="project-tech">
                                <span class="tech-badge">React</span>
                                <span class="tech-badge">Node.js</span>
                                <span class="tech-badge">MongoDB</span>
                            </div>
                            <div class="project-links">
                                <a href="#" class="project-link" target="_blank">
                                    <i data-feather="external-link"></i> Live Demo
                                </a>
                                <a href="#" class="project-link" target="_blank">
                                    <i data-feather="github"></i> Code
                                </a>
                            </div>
                        </div>
                    </div>
                    <div class="project-content">
                        <h3 class="project-title">NexusShop E-commerce</h3>
                        <p class="project-description">
                            Full-featured e-commerce platform with real-time inventory, payment processing, and admin dashboard.
                        </p>
                    </div>
                </div>
                
                <!-- Project 2 -->
                <div class="project-card group">
                    <div class="project-image-container">
                        <img src="http://static.photos/technology/640x360/102" alt="Weather App" class="project-image">
                        <div class="project-overlay">
                            <div class="project-tech">
                                <span class="tech-badge">Vue.js</span>
                                <span class="tech-badge">OpenWeather API</span>
                                <span class="tech-badge">Chart.js</span>
                            </div>
                            <div class="project-links">
                                <a href="#" class="project-link" target="_blank">
                                    <i data-feather="external-link"></i> Live Demo
                                </a>
                                <a href="#" class="project-link" target="_blank">
                                    <i data-feather="github"></i> Code
                                </a>
                            </div>
                        </div>
                    </div>
                    <div class="project-content">
                        <h3 class="project-title">Atmos Weather App</h3>
                        <p class="project-description">
                            Real-time weather application with 5-day forecast, interactive maps, and severe weather alerts.
                        </p>
                    </div>
                </div>
                
                <!-- Project 3 -->
                <div class="project-card group">
                    <div class="project-image-container">
                        <img src="http://static.photos/technology/640x360/103" alt="Chat App" class="project-image">
                        <div class="project-overlay">
                            <div class="project-tech">
                                <span class="tech-badge">React</span>
                                <span class="tech-badge">Socket.io</span>
                                <span class="tech-badge">Firebase</span>
                            </div>
                            <div class="project-links">
                                <a href="#" class="project-link" target="_blank">
                                    <i data-feather="external-link"></i> Live Demo
                                </a>
                                <a href="#" class="project-link" target="_blank">
                                    <i data-feather="github"></i> Code
                                </a>
                            </div>
                        </div>
                    </div>
                    <div class="project-content">
                        <h3 class="project-title">ChatterBox Messenger</h3>
                        <p class="project-description">
                            Real-time chat application with group chats, file sharing, and end-to-end encryption.
                        </p>
                    </div>
                </div>
                
                <!-- Project 4 -->
                <div class="project-card group">
                    <div class="project-image-container">
                        <img src="http://static.photos/technology/640x360/104" alt="Portfolio Generator" class="project-image">
                        <div class="project-overlay">
                            <div class="project-tech">
                                <span class="tech-badge">Next.js</span>
                                <span class="tech-badge">Tailwind CSS</span>
                                <span class="tech-badge">Sanity CMS</span>
                            </div>
                            <div class="project-links">
                                <a href="#" class="project-link" target="_blank">
                                    <i data-feather="external-link"></i> Live Demo
                                </a>
                                <a href="#" class="project-link" target="_blank">
                                    <i data-feather="github"></i> Code
                                </a>
                            </div>
                        </div>
                    </div>
                    <div class="project-content">
                        <h3 class="project-title">PortfolioForge</h3>
                        <p class="project-description">
                            AI-powered portfolio generator that creates personalized websites based on user input.
                        </p>
                    </div>
                </div>
                
                <!-- Project 5 -->
                <div class="project-card group">
                    <div class="project-image-container">
                        <img src="http://static.photos/technology/640x360/105" alt="Notes App" class="project-image">
                        <div class="project-overlay">
                            <div class="project-tech">
                                <span class="tech-badge">React Native</span>
                                <span class="tech-badge">AWS Amplify</span>
                                <span class="tech-badge">GraphQL</span>
                            </div>
                            <div class="project-links">
                                <a href="#" class="project-link" target="_blank">
                                    <i data-feather="external-link"></i> Live Demo
                                </a>
                                <a href="#" class="project-link" target="_blank">
                                    <i data-feather="github"></i> Code
                                </a>
                            </div>
                        </div>
                    </div>
                    <div class="project-content">
                        <h3 class="project-title">NoteSync</h3>
                        <p class="project-description">
                            Cross-platform notes application with cloud sync, markdown support, and collaborative editing.
                        </p>
                    </div>
                </div>
                
                <!-- Project 6 -->
                <div class="project-card group">
                    <div class="project-image-container">
                        <img src="http://static.photos/technology/640x360/106" alt="AI Tools" class="project-image">
                        <div class="project-overlay">
                            <div class="project-tech">
                                <span class="tech-badge">Python</span>
                                <span class="tech-badge">TensorFlow</span>
                                <span class="tech-badge">Flask</span>
                            </div>
                            <div class="project-links">
                                <a href="#" class="project-link" target="_blank">
                                    <i data-feather="external-link"></i> Live Demo
                                </a>
                                <a href="#" class="project-link" target="_blank">
                                    <i data-feather="github"></i> Code
                                </a>
                            </div>
                        </div>
                    </div>
                    <div class="project-content">
                        <h3 class="project-title">AI Toolkit Suite</h3>
                        <p class="project-description">
                            Collection of AI-powered tools including image recognition, text summarization, and sentiment analysis.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Experience Section -->
    <section id="experience" class="py-20 bg-gradient-to-br from-gray-800 to-gray-900">
        <div class="container mx-auto px-6">
            <h2 class="text-4xl font-bold text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                Experience & Education
            </h2>
            
            <div class="timeline">
                <!-- Timeline Item 1 -->
                <div class="timeline-item">
                    <div class="timeline-dot"></div>
                    <div class="timeline-content glass-card">
                        <div class="timeline-date">2021 - Present</div>
                        <h3 class="timeline-title">Senior UI/UX Engineer</h3>
                        <h4 class="timeline-company">TechNova Solutions</h4>
                        <p class="timeline-description">
                            Lead frontend development for enterprise applications, implementing cutting-edge animations and micro-interactions.
                        </p>
                    </div>
                </div>
                
                <!-- Timeline Item 2 -->
                <div class="timeline-item">
                    <div class="timeline-dot"></div>
                    <div class="timeline-content glass-card">
                        <div class="timeline-date">2018 - 2021</div>
                        <h3 class="timeline-title">Frontend Developer</h3>
                        <h4 class="timeline-company">DigitalCraft Studios</h4>
                        <p class="timeline-description">
                            Developed responsive web applications with focus on performance and accessibility.
                        </p>
                    </div>
                </div>
                
                <!-- Timeline Item 3 -->
                <div class="timeline-item">
                    <div class="timeline-dot"></div>
                    <div class="timeline-content glass-card">
                        <div class="timeline-date">2016 - 2018</div>
                        <h3 class="timeline-title">UI Designer</h3>
                        <h4 class="timeline-company">PixelPerfect Agency</h4>
                        <p class="timeline-description">
                            Created wireframes, prototypes, and design systems for various clients across industries.
                        </p>
                    </div>
                </div>
                
                <!-- Timeline Item 4 -->
                <div class="timeline-item">
                    <div class="timeline-dot"></div>
                    <div class="timeline-content glass-card">
                        <div class="timeline-date">2012 - 2016</div>
                        <h3 class="timeline-title">B.Sc. Computer Science</h3>
                        <h4 class="timeline-company">Stanford University</h4>
                        <p class="timeline-description">
                            Specialized in Human-Computer Interaction and Visual Computing.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Certifications Section -->
    <section id="certifications" class="py-20 bg-gray-900/50 backdrop-blur-lg">
        <div class="container mx-auto px-6">
            <h2 class="text-4xl font-bold text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                Certifications
            </h2>
            
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <!-- Certification 1 -->
                <div class="certification-card">
                    <div class="certification-front">
                        <div class="certification-badge bg-gradient-to-br from-blue-500 to-indigo-600">
                            <i data-feather="award"></i>
                        </div>
                        <h3 class="certification-title">Google UX Design Professional</h3>
                        <p class="certification-issuer">Google</p>
                    </div>
                    <div class="certification-back">
                        <p class="certification-description">
                            Comprehensive training in user research, prototyping, and usability testing.
                        </p>
                        <div class="certification-date">Issued: 2022</div>
                    </div>
                </div>
                
                <!-- Certification 2 -->
                <div class="certification-card">
                    <div class="certification-front">
                        <div class="certification-badge bg-gradient-to-br from-purple-500 to-pink-600">
                            <i data-feather="award"></i>
                        </div>
                        <h3 class="certification-title">AWS Certified Developer</h3>
                        <p class="certification-issuer">Amazon Web Services</p>
                    </div>
                    <div class="certification-back">
                        <p class="certification-description">
                            Demonstrated expertise in developing and maintaining AWS applications.
                        </p>
                        <div class="certification-date">Issued: 2021</div>
                    </div>
                </div>
                
                <!-- Certification 3 -->
                <div class="certification-card">
                    <div class="certification-front">
                        <div class="certification-badge bg-gradient-to-br from-green-500 to-teal-600">
                            <i data-feather="award"></i>
                        </div>
                        <h3 class="certification-title">React Nanodegree</h3>
                        <p class="certification-issuer">Udacity</p>
                    </div>
                    <div class="certification-back">
                        <p class="certification-description">
                            Advanced React concepts including hooks, context API, and performance optimization.
                        </p>
                        <div class="certification-date">Issued: 2020</div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Contact Section -->
    <section id="contact" class="py-20 bg-gradient-to-br from-gray-900 to-blue-900/50">
        <div class="container mx-auto px-6">
            <h2 class="text-4xl font-bold text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                Get In Touch
            </h2>
            
            <div class="flex flex-col lg:flex-row gap-12">
                <div class="lg:w-1/2">
                    <div class="glass-card p-8 rounded-2xl h-full">
                        <h3 class="text-2xl font-bold mb-6">Contact Information</h3>
                        
                        <div class="space-y-6">
                            <div class="flex items-start gap-4">
                                <div class="contact-icon bg-gradient-to-br from-pink-500 to-purple-600">
                                    <i data-feather="mail"></i>
                                </div>
                                <div>
                                    <h4 class="font-medium text-gray-300">Email</h4>
                                    <a href="mailto:hello@alexdev.com" class="text-cyan-400 hover:underline">hello@alexdev.com</a>
                                </div>
                            </div>
                            
                            <div class="flex items-start gap-4">
                                <div class="contact-icon bg-gradient-to-br from-blue-500 to-cyan-600">
                                    <i data-feather="phone"></i>
                                </div>
                                <div>
                                    <h4 class="font-medium text-gray-300">Phone</h4>
                                    <a href="tel:+1234567890" class="text-cyan-400 hover:underline">+1 (234) 567-890</a>
                                </div>
                            </div>
                            
                            <div class="flex items-start gap-4">
                                <div class="contact-icon bg-gradient-to-br from-yellow-500 to-orange-600">
                                    <i data-feather="map-pin"></i>
                                </div>
                                <div>
                                    <h4 class="font-medium text-gray-300">Location</h4>
                                    <p class="text-gray-400">San Francisco, CA</p>
                                </div>
                            </div>
                        </div>
                        
                        <div class="mt-12">
                            <h4 class="font-medium text-gray-300 mb-4">Follow Me</h4>
                            <div class="flex gap-4">
                                <a href="#" class="social-icon hover:bg-gradient-to-br from-blue-400 to-blue-600">
                                    <i data-feather="github"></i>
                                </a>
                                <a href="#" class="social-icon hover:bg-gradient-to-br from-sky-400 to-sky-600">
                                    <i data-feather="twitter"></i>
                                </a>
                                <a href="#" class="social-icon hover:bg-gradient-to-br from-blue-600 to-blue-800">
                                    <i data-feather="linkedin"></i>
                                </a>
                                <a href="#" class="social-icon hover:bg-gradient-to-br from-pink-500 to-red-600">
                                    <i data-feather="instagram"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="lg:w-1/2">
                    <div class="glass-card p-8 rounded-2xl">
                        <h3 class="text-2xl font-bold mb-6">Send Me a Message</h3>
                        
                        <form id="contactForm" class="space-y-6">
                            <div class="form-group">
                                <label for="name" class="form-label">Your Name</label>
                                <input type="text" id="name" name="name" class="form-input" required>
                            </div>
                            
                            <div class="form-group">
                                <label for="email" class="form-label">Your Email</label>
                                <input type="email" id="email" name="email" class="form-input" required>
                            </div>
                            
                            <div class="form-group">
                                <label for="subject" class="form-label">Subject</label>
                                <input type="text" id="subject" name="subject" class="form-input" required>
                            </div>
                            
                            <div class="form-group">
                                <label for="message" class="form-label">Message</label>
                                <textarea id="message" name="message" rows="5" class="form-input" required></textarea>
                            </div>
                            
                            <button type="submit" class="w-full py-3 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full font-medium hover:shadow-lg hover:shadow-pink-500/30 transition-all duration-300 transform hover:scale-[1.02]">
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Footer Component -->
    <custom-footer></custom-footer>
    
    <!-- Back to Top Button -->
    <button id="backToTop" class="fixed bottom-8 right-8 bg-gradient-to-br from-cyan-400 to-blue-500 w-12 h-12 rounded-full flex items-center justify-center shadow-lg hover:shadow-cyan-400/30 transition-all duration-300 opacity-0 invisible">
        <i data-feather="arrow-up" class="w-5 h-5"></i>
    </button>

    <!-- Scripts -->
    <script src="https://cdn.jsdelivr.net/npm/particles.js@2.0.0/particles.min.js"></script>
    <script src="components/navbar.js"></script>
    <script src="components/footer.js"></script>
    <script src="script.js"></script>
    <script>
        feather.replace();
        
        // Initialize particles.js
        particlesJS.load('particles-js', 'particles.json', function() {
            console.log('Particles.js loaded');
        });
    </script>
</body>
</html>