pembelian = [10000,120000,40000]
function total(biaya){
    nominal = 0
    for(i =0; i<biaya.length;i++){
        nominal += biaya[i]
    }
    
    if(nominal >= 15000){
        console.log(`total biaya adalah ${nominal}`)
        console.log(`Tapi Dapat diskon 15%!
maka jadi ${nominal - (nominal * 0.15)}`)
    }else{
        console.log(`total biaya adalah ${nominal}`)
    }
    
}

total(pembelian)