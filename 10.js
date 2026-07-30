function validasiemail(email){
    for(i = 0; i < email.length;i++){
        karakter = email[i].slice(0)
        cek1 = ''
        cek2 = ''
        for(a = 0; a < karakter.length;a++){
            if(karakter[a] =='@'){
                cek1 = karakter[a]
            }
            if(karakter[a] == '.'){
                cek2 = karakter[a]
            }
        }
        if(cek1 == '@' && cek2 == '.'){
            console.log(`email user ${email[i]} Valid!`)
        }else(
            console.log(`email user ${email[i]} tidak Valid!`)
        )
    }
}
email = ['yakumo@gmail.com','kirisame.com','tsukasa@gmailcom','tes']
validasiemail(email)