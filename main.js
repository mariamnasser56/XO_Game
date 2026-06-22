//! في حالة التعادل handle
//! زرار اعادة تشغيل اللعبه
//! اخلي اللعبة ف نص الصفحة اظبط التنسيق والاحجام كده
let inputs = document.getElementsByTagName('input');
let head =document.getElementById('head');
let currentPlayer = "X";
let pattern = ["","","","","","","","",""] ;
let winPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], 
    [0, 3, 6], [1, 4, 7], [2, 5, 8], 
    [0, 4, 8], [2, 4, 6] 
];
let winner = " ";
for(let i=0 ; i< inputs.length;i++){
    inputs[i].onclick = function(){
        if(this.value ===''){
        inputs[i].value = currentPlayer ;
        pattern[i] = inputs[i].value;
        for(let x=0;x<winPatterns.length;x++){
            let count = 0;
            for(let j=0;j<3;j++){
                if(pattern[winPatterns[x][j]]==currentPlayer){
                    count++;
                }
            }
            if(count==3){
                winner=currentPlayer;
                head.innerText += currentPlayer;
                setTimeout(() => {
                    location.reload();
                }, 2000);
                return;
            }
        }
        
        if(currentPlayer==="X"){
            currentPlayer = "O";
        }
        else{
            currentPlayer = "X"
        }
        }
    }
    
    

}
