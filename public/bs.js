window.onload = function () {
    light(150,150);
}


// 视差代码
let bg = document.getElementById('bg');
let moon = document.getElementById('moon');
let mountains = document.getElementById('mountains');
let road = document.getElementById('road');
let text = document.getElementById('text');
let isClick = false;
window.addEventListener('scroll', function(){
    if(isClick){
        let value = window.scrollY;
        bg.style.top = value * 0.5 + 'px';
        moon.style.left = -value * 0.5 + 'px';
        mountains.style.top = -value * 0.5 + 'px';
        road.style.top = value * 0.15 + 'px';
        text.style.top = value * 1 + 'px';
    }
})

// 光影
document.addEventListener('click',function(event){
    light(event.clientX,event.clientY);
});
function light(x,y){
    let startText = document.getElementById('start-content');
    let startText1 = document.getElementById('start-content1');
    let startLight = document.getElementById('start-light');

    // let mouseX = event.clientX;
    // let mouseY = event.clientY;
    startLight.style.left = x + 'px';
    startLight.style.top = y + 'px';

    let distanceX = x-startText.offsetLeft-startText.offsetWidth/2;
    let distanceY = y-startText.offsetTop-startText.offsetHeight/2;
    let newShadow = '';
    for(var i=0;i<20;i++){
        let ShadowX = -distanceX*(i/200);
        let ShadowY = -distanceY*(i/200);
        let opacity = 1-i/200;
        newShadow += (newShadow ? ',':'')+ShadowX+'px '+ShadowY+'px 0 rgba(33,33,33,'+opacity+')';
    }
    startText.style.textShadow = newShadow;
    startText1.style.textShadow = newShadow;
}


window.onload = function(){
    const panels = document.querySelectorAll('.panel')
        panels.forEach(panel => {
            panel.addEventListener('click', () => {
                removeActiveClasses()
                panel.classList.add('active')
            })
        })

    function removeActiveClasses() {
        panels.forEach(panel => {
            panel.classList.remove('active')
        })
    }    
}



// 眼睛跟随
document.querySelector('body')
.addEventListener('mousemove',eyeball);
function eyeball(){
    var eye = document.querySelectorAll('.eye');
    eye.forEach(function(eye){
        let x = (eye.getBoundingClientRect().left + eye.clientWidth / 2)
        //y有偏移量
        let y = (eye.getBoundingClientRect().top + eye.clientHeight / 2)+400
        let radian = Math.atan2(event.pageX - x, event.pageY - y);
        let rot = radian * (180 / Math.PI) * -1 + 270;
        eye.style.transform = "rotate(" + rot + "deg)";
    })
}

