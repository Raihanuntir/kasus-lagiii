jamkerja = [[20,10,5,9,10],[9,10,5,9,8],[0,6,15,7,10]]
function gajimingguan(jamkerja){
    for(i = 0; i < jamkerja.length;i++){
        lembur = 0
        totalkerja = jamkerja[i]
        for(a = 0; a < totalkerja.length;a++){
            lembur += totalkerja[a]
        }
        if(lembur > 40){
            console.log(`gaji mingguanmu adalah: ${(lembur * 50000) + (lembur - 40) * 75000 }, maaf karena harus lembur`)
        }else{
            console.log(`gaji mingguanmu adalah: ${lembur * 50000}, semangat kerjanya`)
        }
    }
        

}
gajimingguan(jamkerja)