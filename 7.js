resto = [['padang','Cobek-cobek','tjomot','mcdonald'],[5,4.2,4.6,4.7]]
buka = [true,false,true,false]
function filterrestoran(resto,buka){
    for(i = 0; i < resto[0].length;i++){
        if(resto[1][i] >= 4.5 && buka[i] == true) {
            console.log(`restoran ${resto[0][i]} bagus! rating ${resto[1][i]} dan buka! `)
        }else if(resto[1][i] >= 4.5 && buka[i] == false){
            console.log(`restoran ${resto[0][i]} memiliki rating ${resto[1][i]} tapi tidak buka`)
        }else{
            console.log(`restoran ${resto[0][i]} jelle!`)
        }
    }
}
filterrestoran(resto,buka)