let timerdisplay = document.querySelector(".timerdisplay");

let  start  = document.getElementById("strt");
let  stop  = document.getElementById("stp");
let  reset  = document.getElementById("rest");


let msec  = 0;
let sec  = 0;
let mins = 0;

let timerId = null;

start.addEventListener("click",function(){
    if(timerId !==null){
        clearInterval(timerId);
    }

    timerId = setInterval(startTimer ,10);
})


stp.addEventListener("click",function(){
  
        clearInterval(timerId);

})

rest.addEventListener("click",function(){
  clearInterval(timerId);
  timerdisplay.innerHTML=`00 : 00 : 00`;
  msec = sec = mins= 0;
})


function startTimer(){
    msec++;
    if(msec==100){
        msec=0;
        sec++;
        if(sec == 60 ){
            sec =0;
            mins++;

        }
    }


  let msecString = msec;
  if(msec<10){
    msecString=`0${msec}`;
  }
  else{
    msecString= msec;
  }


   let stpString = sec;
  if(sec<10){
    stpString=`0${sec}`;
  }
  else{
     stpString=  sec;
  }


   let resString = mins;
  if(mins<10){
    resString=`0${mins}`;
  }
  else{
     resString = mins ;
  }

timerdisplay.innerHTML =`${resString}: ${stpString}: ${msecString}`



}