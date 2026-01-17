document.addEventListener("DOMContentLoaded", () => {
  // Hamburger menu
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");
  const navItems = document.querySelectorAll(".nav-links a");

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      navLinks.classList.toggle("active");
      const icon = hamburger.querySelector("i");
      icon.classList.toggle("fa-bars");
      icon.classList.toggle("fa-times");
    });

    navItems.forEach((item) => {
      item.addEventListener("click", () => {
        navLinks.classList.remove("active");
        const icon = hamburger.querySelector("i");
        icon.classList.add("fa-bars");
        icon.classList.remove("fa-times");
      });
    });
  }

  // Sticky navbar
  const navbar = document.getElementById("navbar");
  if (navbar) {
    window.addEventListener("scroll", () => {
      navbar.classList.toggle("scrolled", window.scrollY > 50);
    });
  }
});

/* ============================= */
/* TYPING EFFECT HERO */
/* ============================= */
const texts = ["Civil Engineering Student & Geotechnical Enthusiast"];
const typingElement = document.getElementById("typing");
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeLoop() {
  const currentText = texts[textIndex];

  if (!isDeleting) {
    typingElement.textContent = currentText.slice(0, charIndex++);
    if (charIndex > currentText.length) {
      setTimeout(() => (isDeleting = true), 1200);
    }
  } else {
    typingElement.textContent = currentText.slice(0, charIndex--);
    if (charIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length;
    }
  }

  setTimeout(typeLoop, isDeleting ? 60 : 90);
}

/* ===== ABOUT TYPING (ONCE, FAST) ===== */
const aboutText =
  "I am a Civil Engineering student specializing in Building Construction Engineering. I have a strong interest in geotechnical engineering, which has led me to participate in several competitions and research projects. I am capable of leading teams, developing people, and growing together with an organization. I enjoy building connections, sharing knowledge, and continuously improving myself.";

const aboutEl = document.getElementById("aboutTyping");
let aboutTyped = false;

const typeAbout = () => {
  let i = 0;
  const speed = 10; // agak cepat
  const typing = setInterval(() => {
    aboutEl.textContent += aboutText[i];
    i++;
    if (i >= aboutText.length) {
      clearInterval(typing);
    }
  }, speed);
};

const aboutObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !aboutTyped) {
        aboutTyped = true;
        typeAbout();
      }
    });
  },
  { threshold: 0.5 }
);

aboutObserver.observe(aboutEl);

document.addEventListener("DOMContentLoaded", typeLoop);

/* ================= PROJECT MODAL + LIGHTBOX (FIXED) ================= */
document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("projectModal");
  const closeModal = document.getElementById("closeModal");
  const closeDetailBtn = document.querySelector(".project-detail-btn");
  const modalTitle = document.getElementById("modalTitle");
  const modalGallery = document.getElementById("modalGallery");
  const modalDescription = document.getElementById("modalDescription");
  const modalSkills = document.getElementById("modalSkills");
  const projectButtons = document.querySelectorAll(".project-btn");

  const lightbox = document.getElementById("imageLightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const closeLightbox = document.getElementById("closeLightbox");

  // SAFETY CHECK
  if (
    !modal ||
    !modalTitle ||
    !modalGallery ||
    !modalDescription ||
    !modalSkills ||
    !lightbox ||
    !lightboxImage ||
    !closeLightbox ||
    projectButtons.length === 0
  ) {
    console.warn("Project modal or lightbox element missing");
    return;
  }

  /* ===== PROJECT DATA ===== */
  const projects = {
    1: {
      title: "High-Rise Building Structural Design",
      images: [
        "/IMG/project 1.jpg",
        "/IMG/project1-2.jpg",
        "/IMG/project1-3.jpg",
        "/IMG/project1-4.jpg",
        "/IMG/project1-5.jpg",
      ],
      description:
        "This project focuses on the comprehensive structural design of a reinforced concrete high-rise building. The design process includes preliminary sizing, BIM-based modeling using Autodesk Revit, structural analysis using ETABS, and photorealistic visualization using D5 Render with AI-assisted rendering.",
      skills:
        "Microsoft Excel · Autodesk Revit · ETABS · Structural Engineering",
    },
    2: {
      title: "Steel Warehouse Structural Design",
      images: [
        "/IMG/project 2.jpg",
        "/IMG/project 2.1.jpg",
        "/IMG/project 2.2.jpg",
        "/IMG/project 2.3.jpg",
        "/IMG/project 2.4.jpg",
      ],
      description:
        "The scope includes the analysis and selection of floordeck specifications serving as permanent formwork and positive reinforcement. Composite beam design was performed to evaluate the behavior and strength of steel profiles during both the construction stage and the composite stage. The structural system, geometry, and element placement were modeled in 3D using Autodesk Revit to produce Building Information Modeling (BIM)-based outputs. A critical component of the project involved the analysis and design of bolted connections, including detailed strength calculations to ensure safe force transfer and precise calculations of total bolt requirements for fabrication.",
      skills:
        "SAP2000 · Microsoft Excel · Autodesk Revit · ETABS · Steel Structures · Structural Engineering · Steel Detailing · Steel Buildings · AutoCAD",
    },
    3: {
      title: "Steel Roof Truss Structural Design",
      images: [
        "/IMG/project 3.jpg",
        "/IMG/project 3.1.jpg",
        "/IMG/project 3.2.jpg",
        "/IMG/project 3.3.jpg",
      ],
      description:
        "The scope includes structural analysis and strength calculations of steel profiles used as both tension and compression members. All technical designs and details were visualized through detailed working drawings using AutoCAD. A key aspect of the project is connection analysis, including detailed strength calculations and determination of required bolt quantities to ensure overall structural integrity and safety.",
      skills:
        "SAP2000 · AutoCAD Architecture · Microsoft Excel · Steel Structures · Steel Design · Steel Framing · Steel Detailing · AutoCAD",
    },
    4: {
      title: "Plumbing System Design for Commercial Facility",
      images: [
        "/IMG/project 4.jpg",
        "/IMG/project 4.1.jpg",
        "/IMG/project 4.2.jpg",
        "/IMG/project 4.3.jpg",
        "/IMG/project 4.4.jpg",
        "/IMG/project 4.5.jpg",
      ],
      description:
        "The design process began with demand analysis by calculating total Plumbing Fixture Units (PFU) based on the number and type of fixtures. The PFU values were used to determine pipe sizing for clean water, wastewater, and vent systems in accordance with plumbing standards and hydraulic performance criteria. Workflow schemes and isometric diagrams were developed to visualize piping routes, followed by detailed calculations of pipe hanger requirements, fitting quantities, and a comprehensive Bill of Quantities (BoQ).",
      skills: "Microsoft Excel · Plumbing Design · Plumbing Standards",
    },
  };

  /* ===== OPEN PROJECT MODAL (CARD + BUTTON) ===== */
  const projectCards = document.querySelectorAll(".project-card");
  const openProjectModal = (projectId) => {
    const project = projects[projectId];
    if (!project) return;

    modalTitle.textContent = project.title;
    modalDescription.textContent = project.description;
    modalSkills.innerHTML = `<strong>Skills:</strong><br>${project.skills}`;
    modalGallery.innerHTML = "";

    project.images.forEach((src) => {
      const img = document.createElement("img");
      img.src = src;
      img.alt = project.title;
      img.addEventListener("click", (e) => {
        e.stopPropagation();
        lightboxImage.src = src;
        lightbox.classList.add("active");
      });
      modalGallery.appendChild(img);
    });

    modal.classList.add("active");
    document.body.style.overflow = "hidden";
  };

  /* bind ke card + button */
  projectCards.forEach((card) => {
    const btn = card.querySelector(".project-btn");
    const projectId = btn?.dataset.project;
    if (!projectId) return;

    // klik card
    card.addEventListener("click", () => {
      openProjectModal(projectId);
    });

    // klik button (stop bubble)
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      openProjectModal(projectId);
    });
  });

  /* ===== CLOSE PROJECT MODAL ===== */
  const closeProjectModal = () => {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  };

  if (closeModal) closeModal.addEventListener("click", closeProjectModal);
  if (closeDetailBtn)
    closeDetailBtn.addEventListener("click", closeProjectModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeProjectModal();
  });

  /* ===== LIGHTBOX CLOSE ===== */
  const closeLightboxHandler = () => {
    lightbox.classList.remove("active");
    lightboxImage.src = "";
  };

  closeLightbox.addEventListener("click", (e) => {
    e.stopPropagation();
    closeLightboxHandler();
  });

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightboxHandler();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("active")) {
      closeLightboxHandler();
    }
  });
});

/* ===== SCROLL ANIMATION OBSERVER (FIX FINAL) ===== */
document.body.classList.remove("no-js");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      } else {
        entry.target.classList.remove("active");
      }
    });
  },
  {
    threshold: 0.15, // PENTING: mobile friendly
  }
);

document
  .querySelectorAll(".reveal-item, .curtain, .project-animate")
  .forEach((el) => revealObserver.observe(el));

/* ================= PROJECT BACKGROUND SLIDER ================= */
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".project-card").forEach((card) => {
    let images;

    try {
      images = JSON.parse(card.dataset.images || "[]");
    } catch {
      return;
    }

    if (images.length < 2) return;

    const imageBox = card.querySelector(".project-image");
    if (!imageBox) return;

    let index = 0;

    // init pertama
    imageBox.style.setProperty("--img-current", `url("${images[0]}")`);
    imageBox.style.setProperty("--img-next", `url("${images[1]}")`);

    setInterval(() => {
      const nextIndex = (index + 1) % images.length;

      // set gambar berikutnya
      imageBox.style.setProperty(
        "--img-next",
        `url("${images[nextIndex]}")`
      );

      // mulai animasi
      imageBox.classList.add("slide");

      // setelah animasi selesai
      setTimeout(() => {
        // matikan animasi
        imageBox.classList.add("no-anim");

        // reset posisi
        imageBox.classList.remove("slide");

        // next jadi current (snap)
        imageBox.style.setProperty(
          "--img-current",
          `url("${images[nextIndex]}")`
        );

        // paksa browser commit reset
        imageBox.offsetHeight;

        // hidupkan animasi lagi
        imageBox.classList.remove("no-anim");

        index = nextIndex;
      }, 900); // HARUS sama dgn duration CSS
    }, 4000);
  });
});

