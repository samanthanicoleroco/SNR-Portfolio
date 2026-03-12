const PORTFOLIO = {
  aboutText: `Hi! I’m Samantha Nicole Roco, a content writer and virtual administrative assistant. I help founders and teams stay organized, publish quality content, and keep projects moving. I’m detail-oriented, process-driven, and comfortable working across tools like Google Workspace, project trackers, and content systems.`,

  sections: {
    education: [
      {
        id: "edu-1",
        year: "2022",
        title: "BS In Biology with Specialization in Medical Biology",
        company: "De La Salle University - Dasmarinas",
        details: "Magna Cum Laude"
      }
    ],
    experience: [
      {
        id: "exp-1",
        year: "2025",
        title: "Junior Production Manager",
        company: "Podcraft Alchemy",
        details: "Supported production operations through administrative tasks, task management, coordination, and creating content copy/show notes."
      },
      {
        id: "exp-2",
        year: "2024",
        title: "Virtual Administrative Assistant",
        company: "Mobile and More Solutions",
        details: "Managed inventory and daily sales logs. Coordinated follow-ups across Trello and Google Sheets to ensure timely delivery."
      },
      {
        id: "exp-3",
        year: "2024",
        title: "Blog Editor",
        company: "Motion Bounty, Inc.",
        details: "Conducted in-depth research for blog topics. Edited and proofread articles for clarity and grammatical accuracy."
      },
      {
        id: "exp-4",
        year: "2023",
        title: "Medical Blog Writer",
        company: "Medspecialized Inc. Best Bee AI Marketing",
        details: "Passionate medical blog writer weaving the art of storytelling into the science of SEO. Proficient in leveraging AI tools for dynamic content creation."
      },
      {
        id: "exp-5",
        year: "2023",
        title: "Virtual Assistant",
        company: "Global One Media Inc.",
        details: "Crafting engaging narratives, I excel in administrative tasks, content management, and social media marketing."
      }
    ],
    skills: [
      { name: "SEO Writing", level: 100 },
      { name: "Social Media Marketing", level: 80 },
      { name: "Web Content Writing", level: 100 },
      { name: "Administrative Assistance", level: 90 },
      { name: "Project Management", level: 80 },
      { name: "Graphic Design", level: 55 }
    ],
    socialMedia: [
      { id: "sm-1", title: "Product Posts", img: "image/reset.png" },
      { id: "sm-2", title: "Product Posts", img: "image/many.png" },
      { id: "sm-3", title: "3 Day Reset Challenge", img: "image/plex.png" },
      { id: "sm-4", title: "Elko Billboards", img: "image/elko.png" },
      { id: "sm-5", title: "Maverick Elko", img: "image/maverick.png" },
      { id: "sm-6", title: "Carousel", img: "image/facts.png"},
      { id: "sm-7", title: "Rich", img: "image/rich.png" },
      { id: "sm-8", title: "RichOnAir", img: "image/DidyouKnow.png" },
      { id: "sm-9", title: "RichOnAir", img: "image/Spinning.png" }
    ],
    blogs: [
      {
        id: "blog-1",
        title: "Your Brain, But Better: Samsung Galaxy S26 Release",
        meta: "Samsung Galaxy S26",
        link: "https://www.imobileculture.com/blogs/news/your-brain-but-better-why-the-samsung-galaxy-s26-release-is-the-upgrade-your-soul-needs",
        details: "The Samsung Galaxy S26 release is finally here. Is it actually smarter than us? Explore the new Galaxy AI features and specs in our deep dive."
      },
      {
        id: "blog-2",
        title: "The Intelligence Shift: Phone vs. Coffee",
        meta: "AI-Driven Tech Optimization",
        link: "https://www.imobileculture.com/blogs/news/the-intelligence-shift-is-your-phone-smarter-than-your-morning-coffee",
        details: "Stop letting your gadgets outsmart you! Learn about AI-driven tech optimization, 2026 OS updates, and Mobile Culture."
      },
      {
        id: "blog-3",
        title: "Is Your Android Phone Listening to You?",
        meta: "Android Privacy Settings",
        link: "https://www.imobileculture.com/blogs/news/is-your-android-phone-listening-to-you-here-s-how-to-turn-it-off",
        details: "Learn how to turn off key settings, protect your privacy, and stay updated with the latest mobile tech at Mobile Culture."   
      },
      {
        id: "blog-4",
        title: "First-Time Chemical Peel Guide: What to Expect",
        meta: "Chemical Peel Guide",
        link: "https://www.hiltonheadplasticsurgery.com/first-time-chemical-peel-guide-what-to-expect/",
        details: "Are you considering a chemical peel but don’t know what to expect? The quest for glowing, rejuvenated skin often leads us down new paths."
      },
      {
        id: "blog-5",
        title: "Hives (Urticaria): What It Is & How to Treat It",
        meta: "Hives Treatment Guide",
        link: "https://www.premierallergytx.com/blog/hives-urticaria-what-it-is-why-you-get-it-how-to-treat-it",
        details: "Hives are a common skin condition that can be frustrating. Learn about the causes, symptoms, and effective treatment options."
      }
    ],
    contact: {
      name: "SAMANTHA NICOLE ROCO",
      email: "samanthanicoleroco@gmail.com",
      phone: "+63 917 870 5824",
      socials: [
        { platform: "instagram", link: "https://www.instagram.com/snarxco/", icon: "fa-brands fa-instagram"},
        { platform: "linkedin", link: "https://www.linkedin.com/in/samantha-nicole-roco-1a8405252/", icon: "fa-brands fa-linkedin"},
        { platform: "facebook", link: "https://www.facebook.com/snarxco", icon: "fa-brands fa-facebook"},
      ]
    }
  }
};

/* ELEMENTS & HELPERS */
const aboutTextEl = document.getElementById("aboutText");

function autoResizeTextarea(el) {
  if (!el) return;
  el.style.height = "auto";
  el.style.height = el.scrollHeight + "px";
}

/* NAVBAR SCROLL EFFECT */
const handleNavbarScroll = () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.classList.add('navbar-scrolled');
  } else {
    navbar.classList.remove('navbar-scrolled');
  }
};

/* SCROLL REVEAL LOGIC */
/* RE-TRIGGERING SCROLL REVEAL */
const revealOnScroll = () => {
  const observerOptions = { 
    threshold: 0.15 // Trigger when 15% of section is visible
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      // Find internal elements
      const bars = entry.target.querySelectorAll('.skill-progress');
      const blogEntries = entry.target.querySelectorAll('.dynamic-entry');

      if (entry.isIntersecting) {
        // --- 1. ENTERING VIEW ---
        entry.target.classList.add("section-visible");
        
        // Animate Skill Bars
        bars.forEach(bar => {
          const pct = bar.getAttribute('data-percent');
          bar.style.width = `${pct}%`;
        });

        // Animate Blog/Experience entries (staggered)
        blogEntries.forEach((item, index) => {
          setTimeout(() => {
            item.style.opacity = "1";
            item.style.transform = "translateX(0)";
          }, index * 150); // 150ms delay between each item
        });

      } else {
        // --- 2. LEAVING VIEW (RESET) ---
        // Remove visibility class to allow fade-in again later
        entry.target.classList.remove("section-visible");

        // Reset Skill Bars to 0
        bars.forEach(bar => {
          bar.style.width = "0%";
        });

        // Reset Blog/Experience entries
        blogEntries.forEach(item => {
          item.style.opacity = "0";
          item.style.transform = "translateX(-20px)";
        });
      }
    });
  }, observerOptions);

  document.querySelectorAll('.side-layout-section, .hero').forEach((el) => observer.observe(el));
};

/* RENDER ENGINE */
function renderSection(sectionKey) {
  const listEl = document.getElementById(`${sectionKey}List`);
  if (!listEl) return;

  const data = PORTFOLIO.sections[sectionKey] || [];
  listEl.innerHTML = "";

  if (sectionKey === "skills") {
    data.forEach(skill => {
      listEl.innerHTML += `
        <div class="skill-wrapper">
          <span class="skill-name">${skill.name}</span>
          <div class="skill-bar-bg">
            <div class="skill-progress" data-percent="${skill.level}"></div>
          </div>
        </div>`;
    });
  } 
  else if (sectionKey === "socialMedia") {
    data.forEach(item => {
      listEl.innerHTML += `
        <div class="gallery-item">
          <img src="${item.img}" alt="${item.title}">
        </div>`;
    });
  }
  else {
    data.forEach((item) => {
      const markerText = item.year || item.meta || "";
      const titleHTML = item.link 
        ? `<a href="${item.link}" target="_blank" class="blog-link">${item.title}</a>`
        : item.title;

      listEl.innerHTML += `
        <div class="dynamic-entry">
          <span class="year-marker">${markerText}</span>
          <h3 class="job-title">${titleHTML}</h3>
          ${item.company ? `<p class="company">${item.company}</p>` : ""}
          <p class="description">${item.details}</p>
        </div>`;
    });
  }
}

/* FOOTER RENDERER */
function renderFooter() {
  const footerEl = document.getElementById("footerContact");
  if (!footerEl) return;

  const { name, email, phone, socials } = PORTFOLIO.sections.contact;
  
  footerEl.innerHTML = `
    <div class="footer-container">
      <div class="footer-left">
        <h2 class="footer-heading">Contact Me!</h2>
      </div>
      
      <div class="footer-right">
        <h3 class="contact-name">${name}</h3>
        <p class="contact-detail">${email}</p>
        <p class="contact-detail">${phone}</p>
        
        <div class="social-wrapper">
          <p class="social-label">CONNECT WITH ME</p>
          <div class="social-icons-row">
            ${socials.map(s => `
              <a href="${s.link}" target="_blank" class="social-btn">
                <i class="${s.icon}"></i>
              </a>`).join('')}
          </div>
        </div>
      </div>
    </div>`;
}

// Global Event Listeners
window.addEventListener('scroll', handleNavbarScroll);

// Init
(function init() {
  if (aboutTextEl) {
    aboutTextEl.value = PORTFOLIO.aboutText;
    setTimeout(() => autoResizeTextarea(aboutTextEl), 100);
  }

  ["experience", "education", "skills", "blogs", "socialMedia"].forEach(renderSection);
  
  renderFooter();
  revealOnScroll();
})();