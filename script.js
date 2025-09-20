// $(".cntr-p").scramble(4000, 20, "alphabet", true);
// $(".cntr-p2").scramble(4000, 20, "alphabet", true);
// $(".cntr-p3").scramble(4000, 20, "alphabet", true);

var tl = gsap.timeline();

tl.to(".text-loader",{
    opacity:1,
    duration:0.07,
    stagger:{
        each:0.14,  // 0.07 to show + 0.07 to hide = 0.14
        repeat:1,
        yoyo:true,
    }

})
.to(".loader",{
    display:"none",
})

.to(".cntr-p",{
    onStart:function(){
    $(".cntr-p").scramble(4000, 20, "alphabet", true);

    }
},'a')
.to(".cntr-p2",{
    onStart:function(){
    $(".cntr-p2").scramble(4000, 20, "alphabet", true);

    }
},'a')
.to(".cntr-p3",{
    onStart:function(){
    $(".cntr-p3").scramble(4000, 20, "alphabet", true);

    }
},'a')
.to(".info",{
    onStart:function(){
    $(".info").scramble(4000, 20, "alphabet", true);

    }
},'a')
.to(".contact",{
    onStart:function(){
    $(".contact").scramble(4000, 20, "alphabet", true);

    }
},'a')



var tl2 = gsap.timeline({
    scrollTrigger:{
        trigger:"#one",
        pin:true,
        start:'50% 50%',
        end:'150% 50%',
        scrub:true,
    }
})

tl2.to('.flex-p-content',{
    scale:'0.8'
})
tl2.to('#one-text',{
    top:'50%',
})

gsap.timeline({
    scrollTrigger:{
        trigger:'#img-one',
        start:'0% 90%',
        end:'200% 90%',
        scrub: true,

    }
})

.to("#img-one",{
    backgroundSize:'50%',
})
gsap.timeline({
    scrollTrigger:{
        trigger:'#img-two',
        start:'0% 90%',
        end:'200% 90%',
        scrub: true,

    }
})

.to("#img-two",{
    backgroundSize:'50%',
})
gsap.timeline({
    scrollTrigger:{
        trigger:'#img-three',
        start:'0% 90%',
        end:'200% 90%',
        scrub: true,

    }
})

.to("#img-three",{
    backgroundSize:'50%',
})
gsap.timeline({
    scrollTrigger:{
        trigger:'#img-four',
        start:'0% 90%',
        end:'200% 90%',
        scrub: true,

    }
})

.to("#img-four",{
    backgroundSize:'50%',
})
gsap.timeline({
    scrollTrigger:{
        trigger:'#img-five',
        start:'0% 90%',
        end:'200% 90%',
        scrub: true,

    }
})

.to("#img-five",{
    backgroundSize:'50%',
})
gsap.timeline({
    scrollTrigger:{
        trigger:'#img-six',
        start:'0% 90%',
        end:'200% 90%',
        scrub: true,

    }
})

.to("#img-six",{
    backgroundSize:'50%',
})
gsap.timeline({
    scrollTrigger:{
        trigger:'#img-seven',
        start:'0% 90%',
        end:'200% 90%',
        scrub: true,

    }
})

.to("#img-seven",{
    backgroundSize:'50%',
})
gsap.timeline({
    scrollTrigger:{
        trigger:'#last',
        start:'0% 90%',
        end:'200% 90%',
        scrub: true,

    }
})

.to(".flex-p-content",{
    scale:'1.2',
})

document.querySelector("#img-one").addEventListener("mouseenter", function(){
    document.querySelector("html").style.backgroundColor='#dfd2be';
})

document.querySelector("#img-one").addEventListener("mouseleave", function(){
    document.querySelector("html").style.backgroundColor='#000';
})
document.querySelector("#img-two").addEventListener("mouseenter", function(){
    document.querySelector("html").style.backgroundColor='#1a354e';
})

document.querySelector("#img-two").addEventListener("mouseleave", function(){
    document.querySelector("html").style.backgroundColor='#000';
})
document.querySelector("#img-three").addEventListener("mouseenter", function(){
    document.querySelector("html").style.backgroundColor='#b11215';
})

document.querySelector("#img-three").addEventListener("mouseleave", function(){
    document.querySelector("html").style.backgroundColor='#000';
})
document.querySelector("#img-four").addEventListener("mouseenter", function(){
    document.querySelector("html").style.backgroundColor='#062529';
})

document.querySelector("#img-four").addEventListener("mouseleave", function(){
    document.querySelector("html").style.backgroundColor='#000';
})
document.querySelector("#img-five").addEventListener("mouseenter", function(){
    document.querySelector("html").style.backgroundColor='#b05d22';
})

document.querySelector("#img-five").addEventListener("mouseleave", function(){
    document.querySelector("html").style.backgroundColor='#000';
})
document.querySelector("#img-six").addEventListener("mouseenter", function(){
    document.querySelector("html").style.backgroundColor='#281069';
})

document.querySelector("#img-six").addEventListener("mouseleave", function(){
    document.querySelector("html").style.backgroundColor='#000';
})
document.querySelector("#img-seven").addEventListener("mouseenter", function(){
    document.querySelector("html").style.backgroundColor='#281069';
})

document.querySelector("#img-seven").addEventListener("mouseleave", function(){
    document.querySelector("html").style.backgroundColor='#000';
})











































// tl.to(".text-1",{
//     opacity:1,
//     duration:0.07,
// })
// .to(".text-2",{
//     opacity:1,
//     duration:0.07
// },'a')
// .to(".text-1",{
//     opacity:0,
//   duration:0.07
// },'a')
// .to(".text-3",{
//     opacity:1,
//   duration:0.07
// },'b')
// .to(".text-2",{
//     opacity:0,
//   duration:0.07
// },'b')
// .to(".text-4",{
//     opacity:1,
//   duration:0.07
// },'c')
// .to(".text-3",{
//     opacity:0,
//   duration:0.07
// },'c')
// .to(".text-5",{
//     opacity:1,
//   duration:0.07
// },'d')
// .to(".text-4",{
//     opacity:0,
//   duration:0.07
// },'d')
// .to(".text-6",{
//     opacity:1,
//   duration:0.07
// },'e')
// .to(".text-5",{
//     opacity:0,
//   duration:0.07
// },'e')
// .to(".text-7",{
//     opacity:1,
//   duration:0.07
// },'f')
// .to(".text-6",{
//     opacity:0,
//   duration:0.07
// },'f')
// .to(".text-8",{
//     opacity:1,
//   duration:0.07
// },'g')
// .to(".text-7",{
//     opacity:0,
//   duration:0.07
// },'g')
// .to(".text-9",{
//     opacity:1,
//   duration:0.07
// },'h')
// .to(".text-8",{
//     opacity:0,
//   duration:0.07
// },'h')
// .to(".text-10",{
//     opacity:1,
//   duration:0.07
// },'i')
// .to(".text-9",{
//     opacity:0,
//   duration:0.07
// },'i')
// .to(".text-23",{
//     opacity:1,
//   duration:0.07
// },'j')
// .to(".text-10",{
//     opacity:0,
//   duration:0.07
// },'j')
// .to(".text-63",{
//     opacity:1,
//   duration:0.07
// },'k')
// .to(".text-23",{
//     opacity:0,
//   duration:0.07
// },'k')
// .to(".text-97",{
//     opacity:1,
//   duration:0.07
// },'l')
// .to(".text-63",{
//     opacity:0,
//   duration:0.07
// },'l')
// .to(".text-100",{
//     opacity:1,
//   duration:0.07
// },'m')
// .to(".text-97",{
//     opacity:0,
//   duration:0.07
// },'m')

// .to(".loader",{
//     display:"none",
// })