const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

let station = [
  { id:1, code:"JE01", name:"東京駅"},
  { id:2, code:"JE07", name:"舞浜駅"},
  { id:3, code:"JE12", name:"新習志野駅"},
  { id:4, code:"JE13", name:"幕張豊砂駅"},
  { id:5, code:"JE14", name:"海浜幕張駅"},
  { id:6, code:"JE05", name:"新浦安駅"},
];

let station2 = [
  { id:1, code:"JE01", name:"東京駅", change:"総武本線，中央線，etc", passengers:403831, distance:0 },
  { id:2, code:"JE02", name:"八丁堀駅", change:"日比谷線", passengers:31071, distance:1.2 },
  { id:3, code:"JE05", name:"新木場駅", change:"有楽町線，りんかい線", passengers:67206, distance:7.4 },
  { id:4, code:"JE07", name:"舞浜駅", change:"舞浜リゾートライン", passengers:76156,distance:12.7 },
  { id:5, code:"JE12", name:"新習志野駅", change:"", passengers:11655, distance:28.3 },
  { id:6, code:"JE17", name:"千葉みなと駅", change:"千葉都市モノレール", passengers:16602, distance:39.0 },
  { id:7, code:"JE18", name:"蘇我駅", change:"内房線，外房線", passengers:31328, distance:43.0 },
];

let weapon = [
  { id:1, name:"わかばシューター", type:"シューター", sub:"スプラッシュボム", special:"グレートバリア", rank:1 },
  { id:2, name:"ホットブラスター", type:"ブラスター", sub:"ロボットボム", special:"グレートバリア", rank:3 },
  { id:3, name:"スプラチャージャー", type:"チャージャー", sub:"スプラッシュボム", special:"キューインキ", rank:2 },
  { id:4, name:"スプラローラー", type:"ローラー", sub:"カーリングボム", special:"グレートバリア", rank:2 },
  { id:5, name:"ドライブワイパー", type:"ワイパー", sub:"トーピード", special:"ウルトラハンコ", rank:5 },
  { id:6, name:"トライストリンガー", type:"ストリンガー", sub:"ポイズンミスト", special:"メガホンレーザー5.1ch", rank:4 },
];

let monstar = [
  { id:1, name:"マサムネ：約束の焔刃", attribute:"火", type:"砲撃型", ss:12, luck:"シールド", number:7482},
  { id:2, name:"ネオ：レゾナンス・モード", attribute:"水", type:"砲撃型", ss:6, luck:"シールド", number:8570},
  { id:3, name:"ヤクモ：大荒神武装", attribute:"木", type:"スピード型", ss:12, luck:"クリティカル", number:6737},
  { id:4, name:"エル：堕天モード", attribute:"光", type:"スピード型", ss:12, luck:"ガイド", number:8197},
  { id:5, name:"リンネ：降魔霊装之神巫", attribute:"闇", type:"砲撃型", ss:12, luck:"シールド", number:8929},
];

let mario = [
  {id:1, name:"ドングリへいげん-1", item:"スーパーどんぐり", enemy:"クリボー", secret:"なし", time:400},
  {id:2, name:"デザートさばく-4", item:"ファイアフラワー", enemy:"ガボン", secret:"あり", time:400},
  {id:3, name:"ミントしょとう-沈没船", item:"アイスフラワー", enemy:"テレサ", secret:"あり", time:500},
  {id:4, name:"フローズンだいち-3", item:"ファイアフラワー", enemy:"イガクリボー", secret:"なし", time:400},
  {id:5, name:"ソーダジャングル-砦", item:"スーパーどんぐり", enemy:"カロン", secret:"なし", time:600},
  {id:6, name:"ロックさんみゃく-1", item:"ヨッシー", enemy:"チョロボン", secret:"なし", time:400},
  {id:7, name:"マシュマロうんかい-砦", item:"ファイアフラワー", enemy:"テレサ", secret:"あり", time:400},
  {id:8, name:"ピーチ城(上層)", item:"アイスフラワー", enemy:"クッパ，クッパJr.", secret:"なし", time:600},
  {id:9, name:"スペシャルスター-9", item:"なし", enemy:"ノコノコ", secret:"なし", time:400},
];

app.get("/keiyo2", (req, res) => {
  
  res.render('keiyo2', {data: station2} );
});

app.get("/keiyo2/create", (req, res) => {
  res.redirect('/public/keiyo2_new.html');
});


app.get("/keiyo2/:number", (req, res) => {
  
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_detail', {id: number, data: detail} );
});

app.get("/keiyo2/delete/:number", (req, res) => {

  station2.splice( req.params.number, 1 );
  res.redirect('/keiyo2' );
});

app.post("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = station2.length + 1;
  const code = req.body.code;
  const name = req.body.name;
  const change = req.body.change;
  const passengers = req.body.passengers;
  const distance = req.body.distance;
  station2.push( { id: id, code: code, name: name, change: change, passengers: passengers, distance: distance } );
  console.log( station2 );
  res.render('keiyo2', {data: station2} );
});

app.get("/keiyo2/edit/:number", (req, res) => {
  
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_edit', {id: number, data: detail} );
});

app.post("/keiyo2/update/:number", (req, res) => {
 
  station2[req.params.number].code = req.body.code;
  station2[req.params.number].name = req.body.name;
  station2[req.params.number].change = req.body.change;
  station2[req.params.number].passengers = req.body.passengers;
  station2[req.params.number].distance = req.body.distance;
  console.log( station2 );
  res.redirect('/keiyo2' );
});






app.get("/buki", (req, res) => {
  
  res.render('buki', {data: weapon} );
});

app.get("/buki/create", (req, res) => {
  res.redirect('/public/buki_new.html');
});

app.get("/buki/:number", (req, res) => {
  
  const number = req.params.number;
  const detail = weapon[ number ];
  res.render('buki_detail', {id: number, data: detail} );
});

app.get("/buki/delete1/:number", (req, res) => {
  res.redirect('/public/buki_delete.html' );
});

app.get("/buki/delete/:number", (req, res) => {

  weapon.splice( req.params.number, 1 );
  res.redirect('/buki' );
});

app.post("/buki", (req, res) => {
  const id = weapon.length + 1;
  const name = req.body.name;
  const type = req.body.type;
  const sub = req.body.sub;
  const special = req.body.special;
  const rank = req.body.rank;
  weapon.push( { id: id, name: name, type: type, sub: sub, special: special, rank: rank } );
  console.log( weapon );
  res.render('buki', {data: weapon} );
});

app.get("/buki/edit/:number", (req, res) => {
  
  const number = req.params.number;
  const detail = weapon[ number ];
  res.render('buki_edit', {id: number, data: detail} );
});

app.post("/buki/update/:number", (req, res) => {
 
  weapon[req.params.number].name = req.body.name;
  weapon[req.params.number].type = req.body.type;
  weapon[req.params.number].sub = req.body.sub;
  weapon[req.params.number].special = req.body.special;
  weapon[req.params.number].rank = req.body.rank;
  console.log( weapon );
  res.redirect('/buki' );
});



app.get("/chara", (req, res) => {
  
  res.render('chara', {data: monstar} );
});

app.get("/chara/create", (req, res) => {
  res.redirect('/public/chara_new.html');
});

app.get("/chara/:number", (req, res) => {
  
  const number = req.params.number;
  const detail = monstar[ number ];
  res.render('chara_detail', {id: number, data: detail} );
});

app.get("/chara/delete1/:number", (req, res) => {
  res.redirect('/public/chara_delete.html' );
});

app.get("/chara/delete/:number", (req, res) => {

  monstar.splice( req.params.number, 1 );
  res.redirect('/chara' );
});

app.post("/chara", (req, res) => {
  const id = monstar.length + 1;
  const name = req.body.name;
  const attribute = req.body.attribute;
  const type = req.body.type;
  const ss = req.body.ss;
  const luck = req.body.luck;
  const number = req.body.number;
  monstar.push( { id: id, name: name, attribute: attribute, type: type, ss: ss, luck: luck, number: number } );
  console.log( monstar );
  res.render('chara', {data: monstar} );
});

app.get("/chara/edit/:number", (req, res) => {
  
  const number = req.params.number;
  const detail = monstar[ number ];
  res.render('chara_edit', {id: number, data: detail} );
});

app.post("/chara/update/:number", (req, res) => {

  monstar[req.params.number].name = req.body.name;
  monstar[req.params.number].attribute = req.body.attribute;
  monstar[req.params.number].type = req.body.type;
  monstar[req.params.number].ss = req.body.ss;
  monstar[req.params.number].luck = req.body.luck;
  monstar[req.params.number].number = req.body.number;
  console.log( monstar );
  res.redirect('/chara' );
});



app.get("/course", (req, res) => {
  
  res.render('course', {data: mario} );
});

app.get("/course/create", (req, res) => {
  res.redirect('/public/course_new.html');
});

app.get("/course/:number", (req, res) => {
  
  const number = req.params.number;
  const detail = mario[ number ];
  res.render('course_detail', {id: number, data: detail} );
});

app.get("/course/delete1/:number", (req, res) => {
  res.redirect('/public/course_delete.html' );
});

app.get("/course/delete/:number", (req, res) => {

  mario.splice( req.params.number, 1 );
  res.redirect('/course' );
});

app.post("/course", (req, res) => {
  const id = mario.length + 1;
  const name = req.body.name;
  const item = req.body.item;
  const enemy = req.body.enemy;
  const secret = req.body.secret;
  const time = req.body.time;
  mario.push( { id: id, name: name, item: item, enemy: enemy, secret: secret, time: time } );
  console.log( mario );
  res.render('course', {data: mario} );
});

app.get("/course/edit/:number", (req, res) => {
  
  const number = req.params.number;
  const detail = mario[ number ];
  res.render('course_edit', {id: number, data: detail} );
});

app.post("/course/update/:number", (req, res) => {

  mario[req.params.number].name = req.body.name;
  mario[req.params.number].item = req.body.item;
  mario[req.params.number].enemy = req.body.enemy;
  mario[req.params.number].secret = req.body.secret;
  mario[req.params.number].time = req.body.time;
  console.log( mario );
  res.redirect('/course' );
});



app.get("/keiyo", (req, res) => {
  
  res.render('db1', {data: station });
});

app.get("/keiyo_add", (req, res) => {
  let id = req.query.id;
  let code = req.query.code;
  let name = req.query.name;
  let newdata = { id: id, code: code, name: name };
  station.push( newdata );
  res.render('db1', { data: station });
});

app.get("/hello1", (req, res) => {
  const message1 = "Hello world";
  const message2 = "Bon jour";
  res.render('show', { greet1:message1, greet2:message2});
});

app.get("/hello2", (req, res) => {
  res.render('show', { greet1:"Hello world", greet2:"Bon jour"});
});

app.get("/icon", (req, res) => {
  res.render('icon', { filename:"./public/Apple_logo_black.svg", alt:"Apple Logo"});
});

app.get("/omikuji1", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.send( '今日の運勢は' + luck + 'です' );
});

app.get("/omikuji2", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.render( 'omikuji2', {result:luck} );
});

app.get("/janken", (req, res) => {
  let hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';
  // ここに勝敗の判定を入れる
  // 以下の数行は人間の勝ちの場合の処理なので，
  // 判定に沿ってあいこと負けの処理を追加する
  judgement = '勝ち';
  win += 1;
  total += 1;
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken', display );
});

app.get("/janken2", (req, res) => {
  let hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';
  // ここに勝敗の判定を入れる
  // 以下の数行は人間の勝ちの場合の処理なので，
  // 判定に沿ってあいこと負けの処理を追加する
  judgement = '勝ち';
  win += 1;
  total += 1;
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken', display );
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
