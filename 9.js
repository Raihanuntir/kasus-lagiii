function prosesleaderboard(player){
    for(i = 0; i < player[0].length;i++){
        if(player[1][i] >= 900){
            console.log(`Username ${player[0][i]} dengan skor ${player[1][i]} peringkat Gold Tier`)
        }else if(player[1][i] > 699){
            console.log(`Username ${player[0][i]} dengan skor ${player[1][i]} peringkat Silver Tier`)
        }else{
            console.log(`Username ${player[0][i]} dengan skor ${player[1][i]} peringkat Bronze Tier`)
        }
    }
}
player = [['kogasa tatara','suika ibuki','reimu hakurei','genji'],[1000,899,901,100]]
prosesleaderboard(player)