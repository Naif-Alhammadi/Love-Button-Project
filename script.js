'use strict'
const butt= document.querySelector('.button');
const buttY= document.querySelectorAll('.buttonY');

butt.addEventListener('click', function(){
    document.querySelector('.but').classList.add('butt1');
    
    document.querySelector('.but2').classList.remove('butt2');
});
document.querySelector('.buttonN2').addEventListener('click', function(){
    document.querySelector('.but2').classList.add('butt2');
    document.querySelector('.but3').classList.remove('butt3');
});
document.querySelector('.buttonN3').addEventListener('click', function(){
    document.querySelector('.but3').classList.add('butt3');
    
    document.querySelector('.but4').classList.remove('butt4');
});
document.querySelector('.buttonN4').addEventListener('click', function(){
    document.querySelector('.but4').classList.add('butt4');
    
    document.querySelector('.but5').classList.remove('butt5');
});
document.querySelector('.buttonN5').addEventListener('click', function(){
    document.querySelector('.but5').classList.add('butt5');
    
    document.querySelector('.but6').classList.remove('butt6');
});

for(let i=0;i<buttY.length;i++)
    {
        buttY[i].addEventListener('click',function(){
        document.querySelector('.IK').classList.remove('ReIK');
        document.querySelector('.tex').classList.add('te');
        });
        
}