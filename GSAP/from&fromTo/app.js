//from => you dont have to specify the initial state & fromTo method => you HAVE to specify the default value and also the new animation state

gsap.from('.box1', {
    y: -200,
    duration: 3,
    ease: 'linear',
    repeat: -1,
    yoyo: true,
});

gsap.fromTo('.box2', {
    y: 200, 
    borderRadius: 0,
}, {
    opacity: 1,
    y: -200,
    duration: 3,
    ease: 'linear',
    borderRadius: 100,
    repeat: -1,
    yoyo: true,
})