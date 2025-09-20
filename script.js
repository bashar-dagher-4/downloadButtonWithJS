const downBtn = document.querySelector('.btn')
const fileLink = 'https://drive.google.com/uc?export=download&id=1xfpb4CDBzOj2vzMfdjJLPSi5dvQGwjn6'


downBtn.addEventListener("click" , ()=>{
    if(downBtn.classList.contains('disable-timer')){
        return (location.href = fileLink)
    }
    let timer = downBtn.dataset.timer;
    downBtn.classList.add('timer');
    downBtn.innerHTML = `your file will download in <b>${timer}</b> seconds`
    const initCounter = setInterval(() => {
        if(timer>0){
            timer--;
            return (downBtn.innerHTML = `your file will download in <b>${timer}</b> seconds`) 
        } 
        clearInterval(initCounter)
        location.href = fileLink;
        
        downBtn.textContent = `your file is downloading...`;
        setTimeout(() => {
            downBtn.classList.replace('timer' , 'disable-timer');
            downBtn.innerHTML = `
                <span class="icon material-symbols-outlined">vertical_align_bottom</span>
                <span class="text">download again</span>
            `;
        }, 2000);
    }, 1000);
});