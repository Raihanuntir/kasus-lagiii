tanggalhari = 29
play = [3001,2002,4132,4121,4310,5242]
function filterparkir(tanggalhari,plat){
    for(i = 0; i<plat.length;i++){
        if(plat[i] % 2 == tanggalhari % 2){
            console.log('silahkan masuk')
        }else{
            console.log('tidak boleh masuk')
        }

    }
}
filterparkir(29,play)