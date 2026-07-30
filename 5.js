produk = [0,12,3,50,23,43,10]
threshold = 15
aktif = [true,false,true,true,,false,true,true]
function restock(produk,threshold,aktif){
    for(i = 0; i< produk.length; i++){
        if(threshold >= produk[i] && aktif[i] == true) {
            console.log(`jumlah stock barang ke-${i+1} adalah ${produk[i]} dan barang aktif dijual, Restock cepattt!!!`)
        }else{
            console.log(`jumlah stock barang ke-${i+1} adalah ${produk[i]} tapi tidak aktif dijual, santai dulu bray`)
        }
    }
}
restock(produk,threshold,aktif)