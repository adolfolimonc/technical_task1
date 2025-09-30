(function () {
  // Page content data for each button
  const pageContent = {
    1: {
      // Unmet Need/MOA
      title: "Unmet Medical Need",
      image: "./assets/bg.png",
      text: "Current treatment options for advanced colorectal cancer show limited efficacy in patients with specific molecular profiles. The unmet need represents a critical gap in therapeutic options for this patient population.",
      infoTitle: "Clinical Overview",
      infoText:
        "Advanced colorectal cancer affects over 1.9 million people globally each year, with limited treatment options for specific molecular subtypes.",
      details: [
        { label: "Patient Population", value: "Advanced CRC" },
        { label: "Current Treatments", value: "Limited Options" },
        { label: "Response Rate", value: "15-25%" },
        { label: "Unmet Need", value: "High Priority" },
      ],
    },
    2: {
      // FRESCO-2
      title: "FRESCO-2 Study Design",
      image: "./assets/bg.png",
      text: "FRESCO-2 is a randomized, double-blind, placebo-controlled Phase III study evaluating the efficacy and safety of fruquintinib in patients with metastatic colorectal cancer.",
      infoTitle: "Study Details",
      infoText:
        "Multi-center international study with 691 patients randomized 2:1 to receive fruquintinib plus best supportive care or placebo plus best supportive care.",
      details: [
        { label: "Study Phase", value: "Phase III" },
        { label: "Patients", value: "691" },
        { label: "Countries", value: "14" },
        { label: "Duration", value: "24 months" },
      ],
    },
    3: {
      // Efficacy: OS
      title: "Overall Survival Results",
      image: "./assets/bg.png",
      text: "The FRESCO-2 study demonstrated a statistically significant improvement in overall survival with fruquintinib compared to placebo in patients with metastatic colorectal cancer.",
      infoTitle: "OS Analysis",
      infoText:
        "Primary endpoint analysis showed median OS of 7.4 months vs 4.8 months (HR 0.66, p<0.001) representing a 34% reduction in risk of death.",
      details: [
        { label: "Median OS", value: "7.4 months" },
        { label: "Hazard Ratio", value: "0.66" },
        { label: "P-value", value: "<0.001" },
        { label: "Risk Reduction", value: "34%" },
      ],
    },
    4: {
      // Efficacy: PFS
      title: "Progression-Free Survival",
      image: "./assets/bg.png",
      text: "Fruquintinib demonstrated significant improvement in progression-free survival, with consistent benefit across key patient subgroups and molecular profiles.",
      infoTitle: "PFS Analysis",
      infoText:
        "Secondary endpoint analysis showed median PFS of 3.7 months vs 1.8 months (HR 0.32, p<0.001) with durable responses observed.",
      details: [
        { label: "Median PFS", value: "3.7 months" },
        { label: "Hazard Ratio", value: "0.32" },
        { label: "P-value", value: "<0.001" },
        { label: "DCR", value: "55.5%" },
      ],
    },
    5: {
      // Safety
      title: "Safety Profile",
      image: "./assets/bg.png",
      text: "Fruquintinib demonstrated a manageable safety profile with adverse events consistent with its anti-angiogenic mechanism of action and previous clinical experience.",
      infoTitle: "Safety Summary",
      infoText:
        "Most common treatment-emergent adverse events were hypertension, hand-foot syndrome, and proteinuria, with most being Grade 1-2 in severity.",
      details: [
        { label: "Grade 3+ AEs", value: "63.2%" },
        { label: "Treatment Discontinuation", value: "4.1%" },
        { label: "Dose Reduction", value: "35.8%" },
        { label: "Safety Profile", value: "Manageable" },
      ],
    },
    6: {
      // FRESCO-3
      title: "FRESCO-3 Study",
      image: "./assets/bg.png",
      text: "FRESCO-3 is an ongoing Phase III study evaluating fruquintinib in combination with other targeted therapies for the treatment of advanced colorectal cancer.",
      infoTitle: "Combination Study",
      infoText:
        "This study explores the potential synergistic effects of fruquintinib when combined with other molecularly targeted agents in specific patient populations.",
      details: [
        { label: "Study Phase", value: "Phase III" },
        { label: "Status", value: "Ongoing" },
        { label: "Combination", value: "Multi-target" },
        { label: "Population", value: "Molecularly Selected" },
      ],
    },
    7: {
      // Efficacy: OS (FRESCO-3)
      title: "FRESCO-3 OS Results",
      image: "./assets/bg.png",
      text: "Preliminary results from FRESCO-3 show promising overall survival benefits in the combination therapy arm compared to standard of care.",
      infoTitle: "Interim Analysis",
      infoText:
        "Early data suggests improved outcomes with combination therapy, with detailed results expected in upcoming data readouts.",
      details: [
        { label: "Interim OS", value: "TBD" },
        { label: "Data Maturity", value: "60%" },
        { label: "Next Readout", value: "Q2 2024" },
        { label: "Status", value: "Interim" },
      ],
    },
    8: {
      // Efficacy: PFS (FRESCO-3)
      title: "FRESCO-3 PFS Results",
      image: "./assets/bg.png",
      text: "Progression-free survival data from FRESCO-3 demonstrates the potential benefit of combination therapy in molecularly selected patient populations.",
      infoTitle: "PFS Analysis",
      infoText:
        "Combination therapy shows improved PFS compared to monotherapy, suggesting synergistic effects of targeted combination approaches.",
      details: [
        { label: "Median PFS", value: "TBD" },
        { label: "Hazard Ratio", value: "TBD" },
        { label: "P-value", value: "TBD" },
        { label: "Status", value: "Interim" },
      ],
    },
    9: {
      // Safety (FRESCO-3)
      title: "FRESCO-3 Safety",
      image: "./assets/bg.png",
      text: "Safety monitoring in FRESCO-3 shows manageable toxicity profiles with combination therapy, with appropriate dose modifications implemented.",
      infoTitle: "Safety Monitoring",
      infoText:
        "Ongoing safety assessment demonstrates that combination therapy can be safely administered with appropriate monitoring and dose adjustments.",
      details: [
        { label: "Safety Events", value: "Monitoring" },
        { label: "Dose Modifications", value: "Implemented" },
        { label: "Toxicity Profile", value: "Manageable" },
        { label: "Status", value: "Ongoing" },
      ],
    },
    10: {
      // OOL/ Dosing
      title: "Quality of Life & Dosing",
      image: "./assets/bg.png",
      text: "Patient-reported outcomes and quality of life assessments demonstrate that fruquintinib maintains quality of life while providing clinical benefit.",
      infoTitle: "QOL Assessment",
      infoText:
        "Quality of life questionnaires show maintained or improved patient-reported outcomes during treatment with fruquintinib.",
      details: [
        { label: "QOL Maintenance", value: "Stable" },
        { label: "Patient Satisfaction", value: "High" },
        { label: "Dosing Schedule", value: "Daily" },
        { label: "Compliance", value: "Good" },
      ],
    },
    11: {
      // Assist/ISI
      title: "Assistance & ISI",
      image: "./assets/bg.png",
      text: "Comprehensive patient assistance programs and important safety information support patients and healthcare providers throughout treatment.",
      infoTitle: "Support Programs",
      infoText:
        "Dedicated support services help patients access treatment and manage their care effectively with comprehensive assistance programs.",
      details: [
        { label: "Patient Support", value: "Available" },
        { label: "Financial Assistance", value: "Eligible" },
        { label: "ISI Updates", value: "Regular" },
        { label: "Support Team", value: "24/7" },
      ],
    },
    12: {
      // ISI/ References
      title: "Important Safety Information",
      image: "./assets/bg.png",
      text: "Complete important safety information and clinical references for fruquintinib, including contraindications, warnings, and clinical trial data.",
      infoTitle: "Safety References",
      infoText:
        "Comprehensive safety information and clinical references provide healthcare providers with essential information for patient care.",
      details: [
        { label: "Contraindications", value: "Listed" },
        { label: "Warnings", value: "Updated" },
        { label: "Clinical Data", value: "Complete" },
        { label: "References", value: "Available" },
      ],
    },
  };

  // Get current page from URL parameter or default to first page
  const urlParams = new URLSearchParams(window.location.search);
  const currentPage = parseInt(urlParams.get("page")) || 1;

  // Load content for current page
  function loadPageContent(pageIndex) {
    const content = pageContent[pageIndex];
    if (!content) return;

    // Update left column
    document.getElementById("page-title").textContent = content.title;
    document.getElementById("page-subtitle").textContent =
      content.subtitle || content.title;
    document.getElementById("page-image").src = content.image;
    document.getElementById("page-text").textContent = content.text;

    // Update right column
    document.getElementById("info-title").textContent = content.infoTitle;
    document.getElementById("info-text").textContent = content.infoText;
  }

  // Initialize page content
  loadPageContent(currentPage);

  // Navigation functions
  const buttons = Array.from(document.querySelectorAll(".nav-btn"));
  const arrows = Array.from(document.querySelectorAll(".arrow"));
  const leftArrow = document.querySelector(".arrow-left");
  const rightArrow = document.querySelector(".arrow-right");
  let currentPageIndex = currentPage;

  const setState = (el, state) => el.setAttribute("data-state", state);

  // Initialize active state for current page
  const initializeActiveState = () => {
    buttons.forEach((btn, index) => {
      const active = index === currentPageIndex;
      btn.classList.toggle("is-active", active);
      setState(btn, active ? "active" : "default");
    });
  };

  // Initialize active state
  initializeActiveState();

  // Update arrow visibility and positioning based on current page
  const updateArrows = () => {
    const arrowsContainer = document.querySelector(".arrows");

    if (currentPageIndex === 0) {
      // First page - only right arrow, positioned on the right
      leftArrow.style.display = "none";
      rightArrow.style.display = "flex";
      arrowsContainer.style.justifyContent = "flex-end";
    } else if (currentPageIndex === buttons.length - 1) {
      // Last page - only left arrow, positioned on the left
      leftArrow.style.display = "flex";
      rightArrow.style.display = "none";
      arrowsContainer.style.justifyContent = "flex-start";
    } else {
      // Middle pages - both arrows, space between
      leftArrow.style.display = "flex";
      rightArrow.style.display = "flex";
      arrowsContainer.style.justifyContent = "space-between";
    }
  };

  // Navigation functions
  const goToPage = (index) => {
    if (index >= 0 && index < buttons.length) {
      currentPageIndex = index;
      buttons.forEach((btn, i) => {
        const active = i === index;
        btn.classList.toggle("is-active", active);
        setState(btn, active ? "active" : "default");
      });
      updateArrows();

      // Navigate to appropriate page
      if (index === 0) {
        // Home page
        window.location.href = "index.html";
      } else {
        // Template page for all other buttons
        window.location.href = `template.html?page=${index}`;
      }
    }
  };

  const nextPage = () => {
    if (currentPageIndex < buttons.length - 1) {
      goToPage(currentPageIndex + 1);
    }
  };

  const prevPage = () => {
    if (currentPageIndex > 0) {
      goToPage(currentPageIndex - 1);
    }
  };

  // Button event listeners
  buttons.forEach((btn, index) => {
    if (btn.classList.contains("is-active")) setState(btn, "active");
    btn.addEventListener("mouseenter", () => {
      if (btn.getAttribute("data-state") !== "active") setState(btn, "hover");
    });
    btn.addEventListener("mouseleave", () => {
      if (btn.getAttribute("data-state") !== "active") setState(btn, "default");
    });
    btn.addEventListener("mousedown", () => {
      if (btn.getAttribute("data-state") !== "active") setState(btn, "clicked");
    });
    btn.addEventListener("mouseup", () => {
      if (btn.getAttribute("data-state") !== "active") setState(btn, "hover");
    });
    btn.addEventListener("focus", () => {
      if (btn.getAttribute("data-state") !== "active") setState(btn, "hover");
    });
    btn.addEventListener("blur", () => {
      if (btn.getAttribute("data-state") !== "active") setState(btn, "default");
    });
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      // Set active state immediately before navigation
      setState(btn, "active");
      // Add a small delay to show the active state
      setTimeout(() => {
        goToPage(index);
      }, 100);
    });
  });

  // Arrow event listeners
  arrows.forEach((arrow) => {
    arrow.addEventListener("mouseenter", () => {
      setState(arrow, "hover");
    });
    arrow.addEventListener("mouseleave", () => {
      setState(arrow, "default");
    });
    arrow.addEventListener("mousedown", () => {
      setState(arrow, "clicked");
    });
    arrow.addEventListener("mouseup", () => {
      setState(arrow, "hover");
    });
    arrow.addEventListener("click", (e) => {
      e.preventDefault();
      if (arrow.classList.contains("arrow-left")) {
        prevPage();
      } else if (arrow.classList.contains("arrow-right")) {
        nextPage();
      }
    });
  });

  // Initialize arrows
  updateArrows();

  // Scroll-based navigation
  let isScrolling = false;
  let scrollTimeout;

  const handleScroll = (e) => {
    if (isScrolling) return;

    isScrolling = true;
    clearTimeout(scrollTimeout);

    // Determine scroll direction
    const deltaY = e.deltaY;

    if (deltaY > 0 && currentPageIndex < buttons.length - 1) {
      // Scroll down - go to next page
      nextPage();
    } else if (deltaY < 0 && currentPageIndex > 0) {
      // Scroll up - go to previous page
      prevPage();
    }

    // Reset scrolling flag after a delay
    scrollTimeout = setTimeout(() => {
      isScrolling = false;
    }, 1000);
  };

  // Touch/swipe navigation for mobile
  let touchStartX = 0;
  let touchStartY = 0;
  let touchEndX = 0;
  let touchEndY = 0;

  const handleTouchStart = (e) => {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    touchEndX = e.changedTouches[0].clientX;
    touchEndY = e.changedTouches[0].clientY;

    const deltaX = touchEndX - touchStartX;
    const deltaY = touchEndY - touchStartY;

    // Only trigger if horizontal swipe is more significant than vertical
    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
      if (deltaX > 0 && currentPageIndex > 0) {
        // Swipe right - go to previous page
        prevPage();
      } else if (deltaX < 0 && currentPageIndex < buttons.length - 1) {
        // Swipe left - go to next page
        nextPage();
      }
    }
  };

  // Add event listeners
  window.addEventListener("wheel", handleScroll, { passive: false });
  window.addEventListener("touchstart", handleTouchStart, { passive: true });
  window.addEventListener("touchend", handleTouchEnd, { passive: true });
})();
