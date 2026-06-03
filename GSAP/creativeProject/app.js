var tl = gsap.timeline({
  defaults: {
    opacity: 0,
    ease: "linear",
    duration: 2,
  },
});
tl.fromTo(".sideBar", { width: 0 }, { opacity: 1, width: "30%" });
tl.fromTo(".main-img", { x: 0}, {opacity: 1});
tl.fromTo(".main-content", { x: 100 }, { opacity: 1, x: 0 });
