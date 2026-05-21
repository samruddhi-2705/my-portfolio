$(document).ready(function () {
  // --- Initialization ---
  const theme = localStorage.getItem("theme") || "light";
  if (theme === "dark") {
    $("html").addClass("dark");
    $("#theme-toggle-icon").removeClass("fa-moon").addClass("fa-sun");
  }

  // --- Theme Toggle ---
  function toggleTheme() {
    $("html").toggleClass("dark");
    const isDark = $("html").hasClass("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    $("#theme-toggle-icon, #theme-toggle-mobile i").toggleClass(
      "fa-moon fa-sun",
    );
  }

  $("#theme-toggle, #theme-toggle-mobile").on("click", toggleTheme);

  // --- Header Scroll Effect ---
  $(window).scroll(function () {
    if ($(this).scrollTop() > 50) {
      $("#main-header").addClass(
        "bg-white/80 dark:bg-black/80 backdrop-blur-md shadow-lg",
      );
      $("#main-header nav").removeClass("py-7").addClass("py-4");
    } else {
      $("#main-header").removeClass(
        "bg-white/80 dark:bg-black/80 backdrop-blur-md shadow-lg",
      );
      $("#main-header nav").addClass("py-7").removeClass("py-4");
    }
  });

  // --- Mobile Menu Toggle ---
  $("#mobile-menu-btn").on("click", function () {
    $("#mobile-menu").slideToggle();
  });

  $(".nav-link").on("click", function (e) {
    e.preventDefault();
    const target = $(this).attr("href");
    const headerHeight = $("header").outerHeight();

    if (target === "#") return;

    $("html, body").animate(
      {
        scrollTop: $(target).offset().top - headerHeight,
      },
      800,
    );

    if ($(window).width() < 1024) {
      $("#mobile-menu").slideUp();
    }
  });

  // --- Typing Effect ---
  const words = [
    "Data Analyst",
    "Data Scientist",
    "Problem Solver",
    "Analytical Thinker",
  ];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typingSpeed = 100;
  const eraseSpeed = 50;
  const pauseTime = 2000;

  function type() {
    const currentWord = words[wordIndex];
    const displayText = isDeleting
      ? currentWord.substring(0, charIndex--)
      : currentWord.substring(0, charIndex++);

    $("#typing-text").text(displayText);

    let nextActionSpeed = isDeleting ? eraseSpeed : typingSpeed;

    if (!isDeleting && charIndex > currentWord.length) {
      isDeleting = true;
      nextActionSpeed = pauseTime;
    } else if (isDeleting && charIndex < 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      charIndex = 0;
      nextActionSpeed = 500;
    }

    setTimeout(type, nextActionSpeed);
  }

  type();

  // --- AJAX Projects Loading ---
  function loadProjects() {
    const projectGrid = $("#project-grid");
    const loader = $("#project-loader");
    const errorCard = $("#project-error");

    loader.show();
    errorCard.hide();
    projectGrid.empty();

    $.ajax({
      url: "data.json",
      method: "GET",
      dataType: "json",
      success: function (data) {
        loader.hide();
        data.forEach((project) => {
          const tagsHtml = project.tags
            .map(
              (tag) =>
                `<span class="px-3 py-1 bg-gray-50 dark:bg-gray-900 text-gray-400 text-[10px] font-bold uppercase tracking-widest rounded-full">${tag}</span>`,
            )
            .join("");

          const projectCard = `
            <div class="group flex flex-col gap-3 xl:gap-6 reveal">
              <div class="relative">
                <img src="${project.image}" alt="${project.title}" width="570" height="414" class="rounded-lg w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                <a href="${project.link}" class="absolute top-0 left-0 backdrop-blur-[2px] bg-primary/15 w-full h-full hidden group-hover:flex rounded-lg transition-all duration-300">
                  <span class="flex justify-center items-center p-5 w-full">
                    <svg width="65" height="64" viewBox="0 0 65 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect x="0.333374" width="64" height="64" rx="32" fill="#FE4300"/>
                      <path d="M25.6667 25.3333H39M39 25.3333V38.6666M39 25.3333L25.6667 38.6666" stroke="#FFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </span>
                </a>
              </div>
              <div class="flex flex-col gap-0 xl:gap-2">
                <div class="flex items-center justify-between">
                  <a href="${project.link}">
                    <h5 class="text-xl font-bold hover:text-primary transition-colors">${project.title}</h5>
                  </a>
                  <img src="assets/images/icon/right-arrow-icon.svg" alt="right-arrow-icon" width="30" height="30" class="dark:invert" />
                </div>
                <p class="text-gray-500 dark:text-gray-400">Client: ${project.client || "Creative Studio"}</p>
              </div>
            </div>
          `;
          projectGrid.append(projectCard);
        });
        // Refresh scroll reveal for new elements
        reveal();
      },
      error: function () {
        loader.hide();
        errorCard.show();
      },
    });
  }

  loadProjects();

  // --- Scroll Reveal & Active Link ---
  function reveal() {
    const reveals = $(".reveal");
    const windowHeight = $(window).height();
    const revealPoint = 150;

    reveals.each(function () {
      const revealTop = this.getBoundingClientRect().top;
      if (revealTop < windowHeight - revealPoint) {
        $(this).addClass("active");

        // Trigger counter if it's a counter element or contains counters
        const counters = $(this).find(".counter");
        counters.each(function () {
          if (!$(this).hasClass("counted")) {
            const $this = $(this);
            const countTo = parseInt($this.attr("data-count"));
            let count = 0;
            const duration = 2000;
            const increment = countTo / (duration / 16);

            const updateCount = () => {
              count += increment;
              if (count < countTo) {
                $this.text(Math.floor(count) + "+");
                requestAnimationFrame(updateCount);
              } else {
                $this.text(countTo + "+");
                $this.addClass("counted");
              }
            };
            updateCount();
          }
        });
      }
    });

    // Active link highlighting
    const scrollPos = $(document).scrollTop();
    $("section").each(function () {
      const top = $(this).offset().top - 100;
      const bottom = top + $(this).outerHeight();
      const id = $(this).attr("id");

      if (scrollPos >= top && scrollPos <= bottom) {
        $(".nav-link").removeClass(
          "text-primary font-semibold border-b-2 border-primary",
        );
        $(`.nav-link[href="#${id}"]`).addClass(
          "text-primary font-semibold border-b-2 border-primary",
        );
      }
    });

    // Skills bar animation
    if ($("#about").length && scrollPos > $("#about").offset().top - 400) {
      $(".skill-bar").each(function () {
        const width = $(this).data("width");
        $(this).css("width", width);
      });
    }

    // Back to top button visibility
    if (scrollPos > 500) {
      $("#back-to-top")
        .removeClass("translate-y-20 opacity-0")
        .addClass("translate-y-0 opacity-100");
    } else {
      $("#back-to-top")
        .addClass("translate-y-20 opacity-0")
        .removeClass("translate-y-0 opacity-100");
    }
  }

  $(window).on("scroll", reveal);
  reveal(); // Run once on load

  // Form logic is handled by #contact-form-new

  // Form Submission Logic
  $("#contact-form-new").on("submit", function (e) {
    e.preventDefault();
    const $form = $(this);
    const $successMsg = $("#form-success");
    const formData = {
      name: $form.find("#name").val(),
      number: $form.find("#number").val(),
      email: $form.find("#email").val(),
      message: $form.find("#message").val(),
    };

    // IMPORTANT: Replace YOUR_FORMSPREE_ID with your actual Formspree form ID
    fetch("https://formspree.io/f/mpqnzkky", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(formData),
    })
      .then((response) => {
        if (response.ok) {
          $successMsg.removeClass("hidden");
          $form[0].reset();
          setTimeout(() => {
            $successMsg.addClass("hidden");
          }, 5000);
        } else {
          response.json().then(data => {
            if (Object.hasOwn(data, 'errors')) {
              console.error("Formspree validation error:", data.errors);
            } else {
              console.error("Oops! There was a problem submitting your form");
            }
          });
        }
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  });
});
