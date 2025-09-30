(function () {
  const buttons = Array.from(document.querySelectorAll(".nav-btn"));
  const arrows = Array.from(document.querySelectorAll(".arrow"));
  const leftArrow = document.querySelector(".arrow-left");
  const rightArrow = document.querySelector(".arrow-right");
  let currentPageIndex = 0; // Start at first page (Home)

  const setState = (el, state) => el.setAttribute("data-state", state);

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
