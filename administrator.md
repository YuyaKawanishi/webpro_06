# 管理者向け仕様書

## システム概要
本システムは，以下の3つのデータ管理機能（一覧表示・詳細表示・追加・変更・削除）を1つのWebアプリケーションとして統合したものである．

| 機能の概要 | アクセスURL |
| :--- | :--- |
| スプラトゥーン3のブキ一覧システム | /buki|
| モンスターストライクのキャラクター一覧システム | /chara |
| NewスーパーマリオブラザーズUのコース一覧システム |/course |

---

## インストール方法
 
1. Webブラウザ(Google Chrome等)を起動し，以下のURLにアクセスする．

```text
https://github.com/YuyaKawanishi/webpro_06
```

※[こちら](https://github.com/YuyaKawanishi/webpro_06)をクリックすることでもアクセスできる．

2. 画面内の「fork」をクリックする．

![画像](public/githome.png)

3. githubへのログインを求められた場合はログインをする．

4. 「Create a new fork」と書かれたページに移った場合は，「Owner」で自分のアカウントを選択し，「Create fork」をクリックする．

5. (1)画面内の「Code」をクリックし，(2)のアイコンをクリックする．

![画像](public/githome2.png)

6. ターミナルを開き，適切なディレクトリに移動し，git clone と入力した後にスペースを入力し，5.でコピーしたURLをペーストする．URLが正しく表示されたらEnterを入力し，エラーなくソースファイルがインストールされているか確認する．

※適切なディレクトリへの移動後，5.(2)でURLをコピーしていない場合でも，以下のコマンドをコピー&ペーストすることで実行できる．

```text
git clone https://github.com/YuyaKawanishi/webpro_06.git
```

7. ターミナルで，ソースファイルが保存されたディレクトリ(webpro_06)へ移動し，`npm install`及び`npm install express`を実行する．これにより，システム管理に必要なライブラリをインストールする．

## システムの起動方法

1. ターミナルで，システムのプログラムが保存されたディレクトリ(webpro_06)へ移動し，`npm start`を実行する．

システムが正常に起動されれば，ターミナル上に以下のメッセージが表示される．

```text
> node-http-server@1.0.0 start
> node myapp.js

Example app listening on port 8080!
```
※`node myapp.js`を実行することでもシステムを起動できる．この場合はターミナル上に以下のメッセージが表示される．

```text
Example app listening on port 8080!
```

2. アクセスするには，Webブラウザのアドレスバーに以下のURLを入力する．
- スプラトゥーン3のブキ一覧システム
```text
http://localhost:8080/buki
```

- モンスターストライクのキャラクター一覧システム
```text
http://localhost:8080/chara
```

- NewスーパーマリオブラザーズUのコース一覧システム
```text
http://localhost:8080/course
```
### 起動できない場合の対処法

システムが正常に起動しない場合は，ターミナル(またはWebブラウザ)に表示されるエラーメッセージを確認し，以下の対処を行う．

| エラーメッセージ・症状 | 原因と対処法 |
| :--- | :--- |
| `Error: Cannot find module 'express'`| サーバの起動に必要なライブラリがインストールされていないため，ターミナルを開き，ディレクトリ(webpro_06)内で`npm install`または`npm install express`を実行する．|
| `Error: listen EADDRINUSE: address already in use :::8080`| ポート番号(8080)が既に他のアプリケーションで使用されているため，ポートを使用している他のアプリ（または前回起動したままのターミナル）を終了するか，ソースコード内のポート番号を変更してから再実行する． |
| `Error: Cannot find module '/Users/kawanishiyuya/kojinpro/myapp.js'` |コマンドを実行しているディレクトリが誤っているため，cdコマンドでmyapp.jsが存在するディレクトリ(webpro_06)へ移動してから再度実行する． |
| Webブラウザで「このサイトにアクセスできません」と表示される |サーバーが起動していない(またはURLのポート番号が間違っている)ため，ターミナル上で起動コマンドが実行中であることを確認し，URLのポート番号(8080)が正しいか確認する． |