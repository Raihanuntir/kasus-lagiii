IPK = [4,5,2,3.4,3.6]
pendapatan = [12000000,10000000,5000000,4700000,1200000]
function seleksi(IPK,pendapatan){
    for(i = 0; i<IPK.length;i++){
        if(IPK[i] >= 3.5 && pendapatan[i] >= 5000000){
            console.log(`siswa ke-${i+1} dinyatakan Lolos!`)
        }else{
            console.log(`siswa ke-${i+1} dinyatakan Tidak Lolos!`)
        }
    }
}
seleksi(IPK,pendapatan)