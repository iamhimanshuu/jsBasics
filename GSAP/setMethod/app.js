gsap.set(".box", {
  opacity: 0,
  background: "crimson",
});
gsap.to(".box", {
  opacity: 1,
  duration: 3,
  repeat: -1,
  x: 100,
  yoyo: true,
});
