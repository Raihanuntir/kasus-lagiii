target = 20000
kalori = [1200,5000,1800,2000,10000]
function asupankalori(kalori,target){
    totalkalori = 0
    for(i = 0; i<kalori.length;i++){
        totalkalori += kalori[i]
    }
    if(totalkalori == target){
        console.log(`selamat telah mencapai target kalori sebanayak ${target} Kal`)
    }else if(totalkalori >= target){
        console.log(`target kalori sebanayak ${target} Kal, kalori kamu hari ini ${totalkalori}, kurangi makan kalau ndak mau gendut`)
    }else{
        console.log(`target kalori sebanayak ${target} Kal, kalori kamu hari ini ${totalkalori}, perbanyak makan`)
    }
}
asupankalori(kalori, target)