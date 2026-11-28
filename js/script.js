if (typeof gsap !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  }
  gsap.registerPlugin(ScrollTrigger);

  // 1. Entrada do topo
  gsap.from(".hero-anim", {
    y: 25,
    opacity: 0,
    duration: 0.7,
    stagger: 0.15,
    ease: "power2.out"
  });

  // 2. Barra de progresso no scroll
  gsap.to(".progress-bar", {
    width: "100%",
    ease: "none",
    scrollTrigger: {
      trigger: document.body,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.2
    }
  });

  // 3. Animação nos cards de projetos, habilidades e experiência ao rolar
  gsap.utils.toArray(".card, .skill-box, .exp-item").forEach((item) => {
    gsap.from(item, {
      y: 30,
      opacity: 0,
      duration: 0.6,
      ease: "power2.out",
      scrollTrigger: {
        trigger: item,
        start: "top 88%",
        toggleActions: "play none none none"
      }
    });
  });


// 4. Modal clicável dos projetos
document.querySelectorAll(".card").forEach((card) => {
  card.addEventListener("click", () => {
    const repoUrl = card.getAttribute("data-link");
    if (repoUrl) {
      window.open(repoUrl, "_blank", "noopener,noreferrer");
    }
  });
});