var slider =document.querySelector('.slider');
var showBox =document.querySelector('#fixed-box');
var innerBox =document.querySelector('.inner-box');
var closeBtn =document.querySelector('#close-btn');
var prevBtn =document.querySelector('#prev-btn');
var nextBtn =document.querySelector('#nex-btn');
var imgs =document.querySelectorAll('.slider img');
var imgsArray = [];
var index=0;
for (let i = 0; i < imgs.length; i++) {
    imgsArray.push(imgs[i])
}
console.log(imgsArray);



slider.addEventListener('click',function(e){
    var showImage =e.target.getAttribute('src');
    var imgIndex =e.target;
    index = imgsArray.indexOf(imgIndex);

    if(showImage !=null){
        showBox.style.display ='flex';
        innerBox.style.backgroundImage =`url(${showImage})`
    }
})
showBox.addEventListener('click',function(){
    showBox.style.display ='none';
})
function previous() {
        index--;
    if (index < 0) {
        index = imgsArray.length-1;
    }
    var nextImgTag = imgsArray[index]; 
    var imgSrc = nextImgTag.getAttribute('src');
    innerBox.style.backgroundImage = `url(${imgSrc})`;
}
function nextButton() {
    index++;
    if (index == imgsArray.length) {
        index = 0;
    }
    var nextImgTag = imgsArray[index]; 
    var imgSrc = nextImgTag.getAttribute('src');
    innerBox.style.backgroundImage = `url(${imgSrc})`;
}
nextBtn.addEventListener('click',function(e){
    e.stopPropagation();
    nextButton();
});
prevBtn.addEventListener('click',function(e){
    e.stopPropagation();
    previous();
});
document.addEventListener('keyup', function (e) {
    if(e.key =='ArrowRight'){
        nextButton();
    }else if (e.key =='ArrowLeft') {
        previous();
    } else if (e.key =='Escape'){
        showBox.style.display ='none';
    }
})
