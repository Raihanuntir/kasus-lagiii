function kelompokpasien(pasien){
    for(i = 0; i < pasien[0].length;i++){
        if(pasien[1][i] >= 60){
            console.log(`pasien bernama ${pasien[0][i]} umur ${pasien[1][i]} berkategori prioritas lansia`)
        }else{
            console.log(`pasien bernama ${pasien[0][i]} umur ${pasien[1][i]} berkategori Antrean reguler`)
        }
    }
}
pasien = [['mamat','mimit','mumut','yanto'],[67,58,10,60]]
kelompokpasien(pasien)