window.onload = function () {
    let arr = [
    ["o", "o", "o", "o", "o", "o", "o"],
    ["o", "o", "o", "o", "o", "o", "o"],
    ["o", "o", "o", "o", "o", "o", "o"],
    ["o", "o", "o", "o", "o", "o", "o"],
    ["o", "o", "o", "o", "o", "o", "o"],
    ["o", "o", "o", "o", "o", "o", "o"]]

    function win(arr){

    }

    const elements = document.querySelectorAll('.column')
    console.log(arr)
    
    let turn = 1;
    elements.forEach(element=>{
        element.addEventListener('click',(e)=>{
            let no = parseInt((element.lastElementChild.innerHTML))
            console.log(no)
            let index = parseInt((element.firstElementChild.innerHTML))
            let arr2 = Array.from(element.children)
            if(turn%2!=0){
                arr[index-1][no-1] = "b";
                console.log(arr)
                arr2[index].classList.add('blue')
                index--
                element.firstElementChild.innerHTML = index;
                turn++;
            }
            else if(turn%2==0){
                arr[index-1][no-1] = "r";
                console.log(arr)
                arr2[index].classList.add('red')
                index--
                element.firstElementChild.innerHTML = index;
                turn++;
            }
 
        })
    })

}