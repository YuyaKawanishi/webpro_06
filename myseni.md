```mermaid
stateDiagram-v2
一覧(/keiyo2) --> entry:/keiyo2/:munber
entry : 詳細表示
entry --> 一覧(/keiyo2)
entry --> 編集:/keiyo2/edit/:number
entry --> 削除処理:/keiyo2/delete/:number
削除処理 --> 一覧(/keiyo2)
編集 --> 更新処理:/keiyo2/update/:number
編集 --> 一覧(/keiyo2)
更新処理 --> 一覧(/keiyo2)
一覧(/keiyo2) --> 新規登録:/keiyo2/create
新規登録 --> 一覧(/keiyo2)
新規登録 --> 新規登録処理:post   /keiyo2
新規登録処理 --> 一覧(/keiyo2)

```