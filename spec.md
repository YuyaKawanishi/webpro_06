# 開発者用仕様書(仮)
開発したシステムは以下の3つである．
- システム1：スプラトゥーンのブキ一覧
- システム2：モンスターストライクのキャラクター一覧
- システム3：NewスーパーマリオブラザーズUのコース一覧
## データ構造

### システム1
項目名 | 型 | 内容
-|-|-
id|数値|ブキID
name|文字列|ブキ名
type|文字列|ブキタイプ
sub|文字列|サブウェポン
special|文字列|スペシャルウェポン
rank|数値|入手ランク

### システム2
項目名 | 型 | 内容
-|-|-
id|数値|キャラクターID
name|文字列|キャラクター名
attribute|文字列|属性
type|文字列|戦型
ss|数値|ストライクショット必要ターン数
luck|文字列|ラックスキル
number|数値|図鑑番号

### システム3
項目名 | 型 | 内容
-|-|-
id|数値|コースID
name|文字列|コース名
item|文字列|コース内に出てくるアイテム
enemy|文字列|コース内に出てくる主要な敵
secret|数値|隠しゴールの有無(0：なし　1：あり)
time|数値|制限時間

## ページ遷移

### システム1
一覧画面から以下の動作をする．
- ブキ名をクリックすることで，そのブキの詳細画面に移動する．
- 「ブキを追加」をクリックすることで，ブキを新規登録する画面に移動する．

詳細画面から以下の動作をする．
- 「このブキを削除」をクリックすることで，表示されているブキのデータを削除し，ブキの一覧画面に移動する．
- 「このブキのデータを編集」をクリックすることで，表示されているブキのデータの編集を行う画面に移動する．

新規登録画面および編集画面において，「送信」をクリックするとデータが更新され，一覧画面へ移動する．

処理 | メソッド | リソース名 | 実際の処理のメソッド | 実際の処理のリソース名
-|-|-|-|-
一覧表示|get|/buki|-|-
新規登録|get|/buki/create|post|/buki
詳細表示|get|/buki/:number|-|-
削除|-|-|get|/buki/delete/:number
編集|get|/buki/edit/:number|post|/buki/update/:number


```mermaid
stateDiagram-v2
一覧(/buki) --> entry:/buki/:munber
entry : 詳細表示
entry --> 一覧(/buki)
entry --> 編集:/buki/edit/:number
entry --> 削除処理:/buki/delete/:number
削除処理 --> 一覧(/buki)
編集 --> 更新処理:/buki/update/:number
編集 --> 一覧(/buki)
更新処理 --> 一覧(/buki)
一覧(/buki) --> 新規登録:/buki/create
新規登録 --> 一覧(/buki)
新規登録 --> 新規登録処理:post   /buki
新規登録処理 --> 一覧(/buki)

```

### システム2
一覧画面から以下の動作をする．
- キャラクター名をクリックすることで，そのキャラクターの詳細画面に移動する．
- 「キャラクターを追加」をクリックすることで，キャラクターを新規登録する画面に移動する．

詳細画面から以下の動作をする．
- 「このキャラクターを削除」をクリックすることで，表示されているキャラクターのデータを削除し，キャラクターの一覧画面に移動する．
- 「このキャラクターのデータを編集」をクリックすることで，表示されているキャラクターのデータの編集を行う画面に移動する．

処理 | メソッド | リソース名 | 実際の処理のメソッド | 実際の処理のリソース名
-|-|-|-|-
一覧表示|get|/chara|-|-
新規登録|get|/chara/create|post|/chara
詳細表示|get|/chara/:number|-|-
削除|-|-|get|/chara/delete/:number
編集|get|/chara/edit/:number|post|/chara/update/:number

```mermaid
stateDiagram-v2
一覧(/chara) --> entry:/chara/:munber
entry : 詳細表示
entry --> 一覧(/chara)
entry --> 編集:/chara/edit/:number
entry --> 削除処理:/chara/delete/:number
削除処理 --> 一覧(/chara)
編集 --> 更新処理:/chara/update/:number
編集 --> 一覧(/chara)
更新処理 --> 一覧(/chara)
一覧(/chara) --> 新規登録:/chara/create
新規登録 --> 一覧(/chara)
新規登録 --> 新規登録処理:post   /chara
新規登録処理 --> 一覧(/chara)

```

### システム3
一覧画面から以下の動作をする．
- コース名をクリックすることで，そのコースの詳細画面に移動する．
- 「コースを追加」をクリックすることで，コースを新規登録する画面に移動する．

詳細画面から以下の動作をする．
- 「このコースを削除」をクリックすることで，表示されているコースのデータを削除し，コースの一覧画面に移動する．
- 「このコースのデータを編集」をクリックすることで，表示されているコースのデータの編集を行う画面に移動する．

処理 | メソッド | リソース名 | 実際の処理のメソッド | 実際の処理のリソース名
-|-|-|-|-
一覧表示|get|/course|-|-
新規登録|get|/course/create|post|/course
詳細表示|get|/course/:number|-|-
削除|-|-|get|/course/delete/:number
編集|get|/course/edit/:number|post|/course/update/:number

```mermaid
stateDiagram-v2
一覧(/course) --> entry:/course/:munber
entry : 詳細表示
entry --> 一覧(/course)
entry --> 編集:/course/edit/:number
entry --> 削除処理:/course/delete/:number
削除処理 --> 一覧(/course)
編集 --> 更新処理:/course/update/:number
編集 --> 一覧(/course)
更新処理 --> 一覧(/course)
一覧(/course) --> 新規登録:/course/create
新規登録 --> 一覧(/course)
新規登録 --> 新規登録処理:post   /course
新規登録処理 --> 一覧(/course)

```

## リソースごとの機能の詳細

### システム1
リソース名(一部メソッドを含む) | 機能の詳細 
-|-
get /buki|登録されているブキを一覧で表示する画面へ移動する．
post /buki|新規登録したブキのデータを処理し，一覧画面や詳細画面に表示されるようにする．処理後は一覧画面へ移動する．
/buki/create|一覧画面内の「ブキを追加」をクリックした際に，ブキを新規登録する画面へ移動する．
/buki/:number|一覧画面内のブキ名をクリックした際に，そのブキの詳細を表示する画面へ移動する．
/buki/delete/:number|詳細画面内の「このブキを削除」をクリックした際に，表示されているブキのデータを削除する．削除後はブキの一覧画面へ移動する．
/buki/edit/:number|詳細画面内の「このブキのデータを編集」をクリックした際に，表示されているブキのデータの編集を行う画面へ移動する．
/buki/update/:number|-