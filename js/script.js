document.addEventListener('DOMContentLoaded',()=>{
     const links = document.querySelectorAll('gnb>li>a')
     console.log(links)
     links.forEach(function(link){
          link.addEventListener('click',function(){
               console.log(link.hash)
               let hash = link.hash;
               if(hash){
                    e.preventDefalt();
                    let sec = document.querySelector(hash)
                    // console.log(sec)
                    // window.scrollTo({
                    //      top:sec.offsetTop,
                    //      behavior:'smooth'
                    // })
                    sec.scrollIntoView({behavior:'smooth'})
                    history.pushState(null,null,hash)
               }
          })
     })
})