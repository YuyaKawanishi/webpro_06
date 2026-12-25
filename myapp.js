"use strict";
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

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

//----------------------スプラトゥーン3のブキ一覧システム----------------------------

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

//------------------------------------------------------------------------------

//------------------モンスターストライクのキャラクター一覧システム----------------------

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

//-------------------------------------------------------------------------------

//----------------------NewスーパーマリオブラザーズUのコース一覧システム----------------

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

//-------------------------------------------------------------------------------

app.listen(8080, () => console.log("Example app listening on port 8080!"));