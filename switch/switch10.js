let bahasa = "JP";
switch (bahasa) {
    case "ID":
        console.log(`Language:${bahasa}`)
        console.log(`Selamat datang! Ada yang bisa kami bantu hari ini?`)
        break;
    case "EN":
        console.log(`Language:${bahasa}`)
        console.log(`Welcome! How can we help you today?`)
        break;
    case "JP":
        console.log(`Language:${bahasa}`)
        console.log(`ようこそ！本日はどのようなご用件でしょうか？`)
        break;
    case "KR":
        console.log(`Language:${bahasa}`)
        console.log(`환영합니다! 오늘 무엇을 도와드릴까요?`)
        break;

    default:
        console.log(`Language Not Valid`)
        break;
}