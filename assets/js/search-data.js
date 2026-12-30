// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/apple/";
    },
  },{id: "nav-projects",
          title: "projects",
          description: "Research and course projects in robotics, biomechanics, and mechanical design.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/apple/projects/";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/apple/publications/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "Academic and professional experience in mechanical engineering, robotics, and biomechanics.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/apple/cv/";
          },
        },{id: "post-google-gemini-updates-flash-1-5-gemma-2-and-project-astra",
        
          title: 'Google Gemini updates: Flash 1.5, Gemma 2 and Project Astra <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "We’re sharing updates across our Gemini family of models and a glimpse of Project Astra, our vision for the future of AI assistants.",
        section: "Posts",
        handler: () => {
          
            window.open("https://blog.google/technology/ai/google-gemini-update-flash-ai-assistant-io-2024/", "_blank");
          
        },
      },{id: "post-displaying-external-posts-on-your-al-folio-blog",
        
          title: 'Displaying External Posts on Your al-folio Blog <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.open("https://medium.com/@al-folio/displaying-external-posts-on-your-al-folio-blog-b60a1d241a0a?source=rss-17feae71c3c4------2", "_blank");
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/apple/books/the_godfather/";
            },},{id: "news-awarded-the-president-s-undergraduate-research-award-pura-for-summer-2024",
          title: 'Awarded the President’s Undergraduate Research Award (PURA) for Summer 2024.',
          description: "",
          section: "News",},{id: "news-started-a-process-development-internship-at-boston-scientific",
          title: 'Started a Process Development Internship at Boston Scientific.',
          description: "",
          section: "News",},{id: "news-completed-a-process-development-internship-at-boston-scientific-presenting-final-work-on-optimizing-a-robotic-laser-ablation-system",
          title: 'Completed a Process Development Internship at Boston Scientific, presenting final work on optimizing...',
          description: "",
          section: "News",},{id: "news-awarded-the-chair-s-ambassadors-in-leadership-and-service-fellowship",
          title: 'Awarded the Chair’s Ambassadors in Leadership and Service Fellowship.',
          description: "",
          section: "News",},{id: "news-presented-a-planar-mobility-mechanism-for-secure-and-comfortable-exoskeleton-thigh-interfaces-at-the-gulf-coast-undergraduate-research-symposium-gcurs-rice-university-and-received-a-travel-award-pdf",
          title: 'Presented “A Planar Mobility Mechanism for Secure and Comfortable Exoskeleton Thigh Interfaces” at...',
          description: "",
          section: "News",},{id: "news-submitted-the-thesis-proposal-a-framework-for-evaluating-physical-human-robot-interface-design-to-the-georgia-tech-undergraduate-research-opportunities-program-gt-urop-pdf",
          title: 'Submitted the thesis proposal “A Framework for Evaluating Physical Human-Robot Interface Design” to...',
          description: "",
          section: "News",},{id: "news-awarded-the-nsf-graduate-research-fellowship-grfp-for-the-proposal-adaptive-neck-shoulder-exoskeleton-for-reducing-surgeon-fatigue-pdf-georgia-tech-news-i-declined-the-award-because-i-was-not-enrolling-in-a-graduate-program-that-fall",
          title: 'Awarded the NSF Graduate Research Fellowship (GRFP) for the proposal “Adaptive Neck-Shoulder Exoskeleton...',
          description: "",
          section: "News",},{id: "news-awarded-the-george-w-woodruff-school-of-mechanical-engineering-outstanding-scholar-award-at-the-georgia-tech-student-honors-celebration-georgia-tech-news-power-lab",
          title: 'Awarded the George W. Woodruff School of Mechanical Engineering Outstanding Scholar Award at...',
          description: "",
          section: "News",},{id: "news-graduated-from-georgia-tech-with-a-b-s-in-mechanical-engineering-highest-honors-and-completed-the-undergraduate-thesis-a-device-agnostic-framework-for-evaluating-physical-human-robot-interface-design-in-wearable-robotics-pdf",
          title: 'Graduated from Georgia Tech with a B.S. in Mechanical Engineering (Highest Honors) and...',
          description: "",
          section: "News",},{id: "news-submitted-the-paper-many-legged-morphology-enables-dynamic-robotic-climbing-to-the-ieee-international-conference-on-robotics-and-automation-icra-2027",
          title: 'Submitted the paper “Many-Legged Morphology Enables Dynamic Robotic Climbing” to the IEEE International...',
          description: "",
          section: "News",},{id: "news-joined-the-harvard-biodesign-lab-as-a-research-fellow-in-bioengineering-under-prof-conor-walsh-working-on-ankle-exoskeletons-for-post-stroke-users",
          title: 'Joined the Harvard Biodesign Lab as a Research Fellow in Bioengineering under Prof....',
          description: "",
          section: "News",},{id: "news-the-paper-ergonomic-robotic-hip-exoskeleton-design-with-integrated-second-skin-on-body-sensing-was-accepted-for-publication-in-the-asme-journal-of-biomechanical-engineering",
          title: 'The paper “Ergonomic Robotic Hip Exoskeleton Design with Integrated Second-Skin On-Body Sensing” was...',
          description: "",
          section: "News",},{id: "projects-robotic-ankle-exoskeleton",
          title: 'Robotic Ankle Exoskeleton',
          description: "Supporting post-stroke participant studies, troubleshooting hardware, and preparing an ankle exoskeleton for home use",
          section: "Projects",handler: () => {
              window.location.href = "/apple/projects/0_project/";
            },},{id: "projects-interface-design-evaluation-framework",
          title: 'Interface Design Evaluation Framework',
          description: "Deciding what to measure when evaluating the safety, comfort, fit, usability, and performance of wearable interfaces",
          section: "Projects",handler: () => {
              window.location.href = "/apple/projects/10_project/";
            },},{id: "projects-robotic-hip-exoskeleton",
          title: 'Robotic Hip Exoskeleton',
          description: "User interviews, a redesigned thigh interface, and human-subject testing of a hip exoskeleton",
          section: "Projects",handler: () => {
              window.location.href = "/apple/projects/1_project/";
            },},{id: "projects-robotic-dynamometer",
          title: 'Robotic Dynamometer',
          description: "Measurement platform for ankle torque and how people control force",
          section: "Projects",handler: () => {
              window.location.href = "/apple/projects/2_project/";
            },},{id: "projects-dynamic-simulation-of-hip-knee-joint-mechanics",
          title: 'Dynamic Simulation of Hip-Knee Joint Mechanics',
          description: "Double-pendulum model for analyzing human lower-limb dynamics and stability",
          section: "Projects",handler: () => {
              window.location.href = "/apple/projects/3_project/";
            },},{id: "projects-design-and-control-of-an-autonomous-robot",
          title: 'Design and Control of an Autonomous Robot',
          description: "Autonomous robot with scissor lift mechanism and obstacle clearing capabilities",
          section: "Projects",handler: () => {
              window.location.href = "/apple/projects/4_project/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%61%6C%65%6B%73%61%6E%64%61%72_%62%6F%73%6B%6F%76%69%63@%73%65%61%73.%68%61%72%76%61%72%64.%65%64%75", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/aboskovic3", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
